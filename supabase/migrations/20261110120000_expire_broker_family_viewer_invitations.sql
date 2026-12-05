-- NAK-207: scrub expired, unconsumed Family Viewer invitations in the
-- existing Broker Introduction maintenance job. Each call locks at most
-- 100 rows worth of candidates and returns only an aggregate.
create function public.expire_broker_family_viewer_invitations()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  selected_invitation_ids uuid[];
  scrubbed integer;
begin
  if auth.role() is distinct from 'service_role' then
    raise exception 'service role required' using errcode='42501';
  end if;

  -- Roster and invitation commands serialize on the candidate first.
  -- Skip a busy candidate instead of delaying onboarding or activation.
  select array(
    select invitation.id
    from app_private.candidate_family_viewer_invitations invitation
    join app_private.candidate_family_viewers viewer on viewer.id=invitation.family_viewer_id
    join public.candidates candidate on candidate.id=viewer.candidate_id
    where invitation.token_hash is not null
      and invitation.accepted_at is null and invitation.revoked_at is null
      and invitation.expires_at<=pg_catalog.now()
      and viewer.status='pending_verification'
    order by invitation.expires_at,invitation.id
    limit 100
    for no key update of candidate skip locked
  ) into selected_invitation_ids;

  -- Use a fresh statement after locking. A concurrent replacement may
  -- already have revoked the invitation selected by the earlier snapshot.
  -- Account deletion can hold invitation or viewer locks before reaching
  -- a candidate. Never wait for those rows while holding the candidate lock.
  with lockable as materialized (
    select invitation.id
    from app_private.candidate_family_viewer_invitations invitation
    join app_private.candidate_family_viewers viewer on viewer.id=invitation.family_viewer_id
    where invitation.id=any(selected_invitation_ids)
      and invitation.token_hash is not null
      and invitation.accepted_at is null and invitation.revoked_at is null
      and invitation.expires_at<=pg_catalog.now()
      and viewer.status='pending_verification'
    order by invitation.expires_at,invitation.id
    for update of invitation skip locked
    for no key update of viewer skip locked
  ), expired as (
    update app_private.candidate_family_viewer_invitations invitation
    set revoked_at=pg_catalog.now(),token_hash=null,
        intended_email_hash=repeat('0',64),intended_email_hint='Removed',
        invited_by=null,accepted_by=null
    where invitation.id in (select id from lockable)
    returning invitation.family_viewer_id
  ), retired as (
    update app_private.candidate_family_viewers viewer
    set status='revoked',role='viewer',revoked_at=pg_catalog.now(),
        revoked_by=null,verified_user_id=null,verified_at=null,
        candidate_approved_by=null,candidate_approved_at=null,
        proposed_by_user_id=null,intended_email_hash=repeat('0',64),
        intended_email_hint='Removed',display_name='Removed family viewer',
        relationship_kind='relative',relationship_label=null,
        preferred_locale=null,row_version=row_version+1,updated_at=pg_catalog.now()
    where viewer.id in (select family_viewer_id from expired)
      and viewer.status='pending_verification'
    returning viewer.id
  ), logged as (
    insert into app_private.brokerdesk_audit_events (event_name,resource_type,outcome,safe_details)
    select 'family_viewer.invitation_expired','family_viewer','succeeded','{}'::jsonb
    from retired
  )
  select count(*)::integer into scrubbed from expired;

  return scrubbed;
end;
$$;

revoke all on function public.expire_broker_family_viewer_invitations()
from public,anon,authenticated,service_role;
grant execute on function public.expire_broker_family_viewer_invitations() to service_role;
