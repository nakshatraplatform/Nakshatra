-- Broker-only published discovery. Keep the existing create and disclosure RPCs.
create function app_private.broker_discovery_source(
  p_actor uuid, p_workspace_ref text, p_source_relationship_ref text
) returns public.broker_clients
language plpgsql stable set search_path='' as $$
declare
  organization_record public.organizations%rowtype;
  source_record public.broker_clients%rowtype;
  source_owner_id uuid;
begin
  select organization.* into organization_record
  from public.organizations organization
  where organization.workspace_ref = p_workspace_ref
    and organization.type = 'matchmaker_agency'
    and organization.status = 'active'
    and app_private.brokerdesk_entitlement_enabled(organization.id);
  select relationship.* into source_record
  from public.broker_clients relationship
  where relationship.organization_id = organization_record.id
    and relationship.relationship_ref = p_source_relationship_ref;
  select candidate.primary_owner_user_id into source_owner_id
  from public.candidates candidate
  where candidate.id = source_record.candidate_id;
  if organization_record.id is null or source_record.id is null
    or source_owner_id is null
    or source_record.relationship_status <> 'active'
    or not app_private.candidate_is_introduction_ready(source_record.candidate_id)
    or not app_private.member_has_brokerdesk_capability(
      p_actor,p_workspace_ref,'introductions.create',p_source_relationship_ref
    )
    or not app_private.member_has_brokerdesk_capability(
      p_actor,p_workspace_ref,'introductions.send',p_source_relationship_ref
    )
    or not app_private.relationship_has_active_mandate(
      p_workspace_ref,p_source_relationship_ref,'introductions.create'
    )
    or not app_private.relationship_has_active_mandate(
      p_workspace_ref,p_source_relationship_ref,'introductions.send'
    )
  then return null; end if;
  return source_record;
end;
$$;

create function app_private.broker_discovery_targets(
  p_actor uuid, p_workspace_ref text, p_source public.broker_clients,
  p_target_ref text, p_after text default null
) returns table(relationship_id uuid, relationship_ref text, portfolio_id uuid, published_data jsonb)
-- Private SQL helper with qualified table/function names. Let PostgreSQL inline it
-- into search so page, eligibility, and filter predicates can share one plan.
language sql stable as $$
  select target.id, target.relationship_ref, portfolio.id, portfolio.published_data
  from public.broker_clients target
  join public.candidates target_candidate on target_candidate.id=target.candidate_id
  join public.candidates source_candidate on source_candidate.id=(p_source).candidate_id
  join public.portfolios portfolio on portfolio.candidate_id=target.candidate_id
  where target.organization_id=(p_source).organization_id
    and (p_target_ref is null or target.relationship_ref=p_target_ref)
    and (p_after is null or target.relationship_ref>p_after)
    and target.id<>(p_source).id and target.candidate_id<>(p_source).candidate_id
    and portfolio.is_published and portfolio.published_data is not null
    and (portfolio.expires_at is null or portfolio.expires_at>now())
    and target_candidate.primary_owner_user_id is not null
    and target_candidate.primary_owner_user_id <> source_candidate.primary_owner_user_id
    and target.relationship_status = 'active'
    and app_private.candidate_is_introduction_ready(target.candidate_id)
    and app_private.member_has_brokerdesk_capability(
      p_actor,p_workspace_ref,'customers.read',target.relationship_ref
    )
    and app_private.relationship_has_active_mandate(
      p_workspace_ref,target.relationship_ref,'customers.read'
    )
$$;

-- Preserve the old RPC shape for existing clients.
create or replace function public.resolve_broker_introduction_recipients(
  p_workspace_ref text, p_source_relationship_ref text
) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare source public.broker_clients;
begin
  perform app_private.require_current_session();
  source:=app_private.broker_discovery_source(auth.uid(),p_workspace_ref,p_source_relationship_ref);
  if source.id is null then return '{"available":false}'::jsonb; end if;
  return jsonb_build_object('available',true,'recipients',coalesce((
    select jsonb_agg(jsonb_build_object(
      'relationshipRef',target.relationship_ref,
      'displayName',coalesce(nullif(btrim(target.published_data#>>'{personal,name}'),''),'Customer'),
      'gender',target.published_data#>>'{personal,gender}',
      'location',target.published_data#>>'{personal,current_location}'
    ) order by target.published_data#>>'{personal,name}')
    from app_private.broker_discovery_targets(auth.uid(),p_workspace_ref,source,null) target
  ),'[]'::jsonb));
end;
$$;

-- The same pinned hero and live visibility check serves the card and image read.
create function app_private.broker_discovery_photo(p_portfolio_id uuid)
returns text language sql stable set search_path='' as $$
  select media.thumbnail_path
  from public.portfolios portfolio
  join lateral (
    select version.public_media from app_private.portfolio_disclosure_versions version
    where version.portfolio_id=portfolio.id order by version.version_number desc limit 1
  ) latest on true
  cross join lateral jsonb_array_elements(latest.public_media) entry
  join public.portfolio_media media on media.id::text=entry->>'key' and media.portfolio_id=portfolio.id
  where portfolio.id=p_portfolio_id and media.visibility='public' and media.media_type='hero'
    and entry->>'mediaType'='hero' and entry->>'presentation'='clear'
    and entry->>'accessPath'=media.storage_path
    and media.storage_path ~ '\.webp$'
    and media.thumbnail_path=regexp_replace(media.storage_path,'\.webp$','-thumb.webp')
    and app_private.storage_path_is_canonical(media.thumbnail_path)
    and split_part(media.thumbnail_path,'/',1)=portfolio.user_id::text
    and split_part(media.thumbnail_path,'/',2)=portfolio.id::text
    and split_part(media.thumbnail_path,'/',3)<>''
    and split_part(media.thumbnail_path,'/',4)=''
  order by media.sort_order,media.id limit 1
$$;

create function public.search_broker_introduction_profiles(
  p_workspace_ref text, p_source_relationship_ref text, p_filters jsonb, p_after text default null
) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare source public.broker_clients;
begin
  perform app_private.require_current_session();
  if p_filters is null or jsonb_typeof(p_filters)<>'object' or octet_length(p_filters::text)>1200
  then return '{"available":false}'::jsonb; end if;
  if exists (select 1 from jsonb_object_keys(p_filters) k where k not in (
      'gender','minInches','maxInches','regionCode','city','qualification','rashi','nakshatra'))
    or coalesce(p_filters->>'minInches','48') !~ '^(4[89]|[5-7][0-9]|8[0-4])$'
    or coalesce(p_filters->>'maxInches','84') !~ '^(4[89]|[5-7][0-9]|8[0-4])$'
    or ((p_filters->>'regionCode') is null) <> ((p_filters->>'city') is null)
    or (p_after is not null and p_after !~ '^bcr_[0-9a-f]{32}$')
  then return '{"available":false}'::jsonb; end if;
  if (p_filters->>'minInches')::int>(p_filters->>'maxInches')::int then
    return '{"available":false}'::jsonb;
  end if;
  source:=app_private.broker_discovery_source(auth.uid(),p_workspace_ref,p_source_relationship_ref);
  if source.id is null then return '{"available":false}'::jsonb; end if;
  return (
    with page as materialized (
      select target.*, facts.height_inches
      from app_private.broker_discovery_targets(auth.uid(),p_workspace_ref,source,null,p_after) target
      cross join lateral (
        select case when target.published_data#>>'{vitals,height}' ~ '^([4-6]''([0-9]|1[01])|7''0)"$'
        then split_part(target.published_data#>>'{vitals,height}','''',1)::int*12
          + trim(trailing '"' from split_part(target.published_data#>>'{vitals,height}','''',2))::int end height_inches
      ) facts
      where not exists (
          select 1 from app_private.broker_introductions intro
          where intro.organization_id=source.organization_id
            and intro.access_model='identity_bound' and intro.revoked_at is null
            and intro.status in ('created','shared','responded')
            and least(intro.broker_client_id,intro.recipient_broker_client_id)=least(source.id,target.relationship_id)
            and greatest(intro.broker_client_id,intro.recipient_broker_client_id)=greatest(source.id,target.relationship_id)
        )
        and (p_filters->>'gender' is null or target.published_data#>>'{personal,gender}'=p_filters->>'gender')
        and (p_filters->>'minInches' is null or facts.height_inches>=(p_filters->>'minInches')::int)
        and (p_filters->>'maxInches' is null or facts.height_inches<=(p_filters->>'maxInches')::int)
        and (p_filters->>'regionCode' is null or (
          target.published_data#>>'{personal,region_code}'=p_filters->>'regionCode'
          and target.published_data#>>'{personal,country_code}'=split_part(p_filters->>'regionCode','-',1)
          and lower(btrim(target.published_data#>>'{personal,city}'))=lower(btrim(p_filters->>'city'))
        ))
        and (p_filters->>'qualification' is null or target.published_data#>>'{education,qualification_level}'=p_filters->>'qualification')
        and (p_filters->>'rashi' is null or target.published_data#>>'{astrology,rashi}'=p_filters->>'rashi')
        and (p_filters->>'nakshatra' is null or target.published_data#>>'{astrology,nakshatra}'=p_filters->>'nakshatra')
      order by target.relationship_ref limit 13
    ), visible as (
      select * from page order by relationship_ref limit 12
    )
    select jsonb_build_object('available',true,'hasMore',(select count(*)>12 from page),
      'profiles',coalesce(jsonb_agg(jsonb_build_object(
        'relationshipRef',visible.relationship_ref,
        'displayName',left(coalesce(nullif(btrim(visible.published_data#>>'{personal,name}'),''),'Customer'),180),
        'heightInches',visible.height_inches,
        'age',case
          when visible.published_data#>>'{personal,dob}' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
            and pg_input_is_valid(visible.published_data#>>'{personal,dob}','date')
          then extract(year from age(current_date,(visible.published_data#>>'{personal,dob}')::date))::int
        end,
        'location',left(visible.published_data#>>'{personal,current_location}',240),
        'profession',left(visible.published_data#>>'{career,title}',200),
        'qualification',left(visible.published_data#>>'{education,qualification_level}',100),
        'hasPhoto',app_private.broker_discovery_photo(visible.portfolio_id) is not null
      ) order by visible.relationship_ref),'[]'::jsonb))
    from visible
  );
end;
$$;

create function public.resolve_broker_discovery_photo(
  p_workspace_ref text, p_source_relationship_ref text, p_target_ref text, p_actor uuid, p_session_id uuid
) returns text language plpgsql stable security definer set search_path='' as $$
declare source public.broker_clients;
begin
  if p_target_ref is null or not exists (
    select 1 from auth.sessions s where s.id=p_session_id and s.user_id=p_actor
  ) or exists (
    select 1 from public.account_deletion_requests d where d.user_id=p_actor and d.status='processing'
  ) then return null; end if;
  source:=app_private.broker_discovery_source(p_actor,p_workspace_ref,p_source_relationship_ref);
  if source.id is null then return null; end if;
  return (
    select app_private.broker_discovery_photo(target.portfolio_id)
    from app_private.broker_discovery_targets(p_actor,p_workspace_ref,source,p_target_ref) target
    limit 1
  );
end;
$$;

-- Social crawlers receive the company label only for an active shared link.
create function public.resolve_broker_introduction_share_brand(p_introduction_ref text, p_include_unshared boolean default false)
returns text language sql stable security definer set search_path='' as $$
  select left(coalesce(nullif(btrim(profile.display_name),''),agency.name),180)
  from app_private.broker_introductions intro
  join public.organizations agency on agency.id=intro.organization_id
  left join public.matchmaker_profiles profile on profile.organization_id=agency.id
  join public.broker_clients source on source.id=intro.broker_client_id and source.organization_id=agency.id
  join public.broker_clients recipient on recipient.id=intro.recipient_broker_client_id and recipient.organization_id=agency.id
  where intro.introduction_ref=p_introduction_ref and intro.access_model='identity_bound'
    and agency.status='active' and app_private.brokerdesk_entitlement_enabled(agency.id)
    and ((intro.status in ('shared','responded') and intro.shared_at is not null)
      or (p_include_unshared and intro.status='created'))
    and intro.revoked_at is null
    and (intro.expires_at>now() or intro.complete_access_expires_at>now())
    and intro.source_response is distinct from 'declined' and intro.response is distinct from 'declined'
    and app_private.candidate_is_introduction_ready(source.candidate_id)
    and app_private.candidate_is_introduction_ready(recipient.candidate_id)
    and app_private.relationship_has_active_mandate(agency.workspace_ref,source.relationship_ref,'introductions.send')
    and app_private.relationship_has_active_mandate(agency.workspace_ref,recipient.relationship_ref,'customers.read')
$$;

revoke all on function app_private.broker_discovery_source(uuid,text,text),
  app_private.broker_discovery_targets(uuid,text,public.broker_clients,text,text),
  app_private.broker_discovery_photo(uuid)
  from public,anon,authenticated,service_role;
revoke all on function public.search_broker_introduction_profiles(text,text,jsonb,text),
  public.resolve_broker_discovery_photo(text,text,text,uuid,uuid),
  public.resolve_broker_introduction_share_brand(text,boolean)
  from public,anon,authenticated,service_role;
grant execute on function public.search_broker_introduction_profiles(text,text,jsonb,text) to authenticated;
grant execute on function public.resolve_broker_discovery_photo(text,text,text,uuid,uuid),
  public.resolve_broker_introduction_share_brand(text,boolean) to service_role;
