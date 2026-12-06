-- Freeze the locked row set once per invocation, even under a nested-loop plan.
create or replace function public.run_retention_class(p_class text,p_limit integer default 500) returns jsonb
language plpgsql security definer set search_path='' as $$
declare v_affected integer; remaining bigint;
begin
  perform app_private.require_identity_verification_worker();
  if p_limit is null or p_limit not between 1 and 1000 then raise exception 'invalid retention batch' using errcode='22023'; end if;
  perform 1 from app_private.retention_run_state where class=p_class for update;
  if not found then raise exception 'invalid retention class' using errcode='22023'; end if;
  case p_class
  when 'rateLimitsDeleted' then
    with batch as materialized (
      select ctid from app_private.api_rate_limits where updated_at < now()-interval '2 days' limit p_limit for update skip locked
    )
    delete from app_private.api_rate_limits as target
    using batch where target.ctid=batch.ctid;
    get diagnostics v_affected=row_count;
    select count(*) into remaining from app_private.api_rate_limits where updated_at < now()-interval '2 days';
  when 'viewerSessionsDeleted' then
    with batch as materialized (
      select ctid from public.viewer_sessions where started_at < now()-interval '90 days' limit p_limit for update skip locked
    )
    delete from public.viewer_sessions as target
    using batch where target.ctid=batch.ctid;
    get diagnostics v_affected=row_count;
    select count(*) into remaining from public.viewer_sessions where started_at < now()-interval '90 days';
  when 'portfolioViewsDeleted' then
    with batch as materialized (
      select ctid from public.portfolio_views where viewed_at < now()-interval '395 days' limit p_limit for update skip locked
    )
    delete from public.portfolio_views as target
    using batch where target.ctid=batch.ctid;
    get diagnostics v_affected=row_count;
    select count(*) into remaining from public.portfolio_views where viewed_at < now()-interval '395 days';
  when 'portfolioEventsDeleted' then
    with batch as materialized (
      select ctid from public.portfolio_events where created_at < now()-interval '395 days' limit p_limit for update skip locked
    )
    delete from public.portfolio_events as target
    using batch where target.ctid=batch.ctid;
    get diagnostics v_affected=row_count;
    select count(*) into remaining from public.portfolio_events where created_at < now()-interval '395 days';
  when 'accessAuditEventsDeleted' then
    with batch as materialized (
      select ctid from public.access_audit_events where created_at < now()-interval '730 days' limit p_limit for update skip locked
    )
    delete from public.access_audit_events as target
    using batch where target.ctid=batch.ctid;
    get diagnostics v_affected=row_count;
    select count(*) into remaining from public.access_audit_events where created_at < now()-interval '730 days';
  when 'interestRequestsAnonymized' then
    with batch as materialized (
      select ctid from public.interest_requests r where app_private.interest_request_retention_due(r) limit p_limit for update skip locked
    )
    update public.interest_requests as target set viewer_name=null,viewer_phone=null,viewer_email=null,viewer_family_context=null,message=null,request_reason=null,requester_user_id=null,prospect_key_hash=null,metadata='{}'::jsonb,updated_at=now()
    from batch where target.ctid=batch.ctid;
    get diagnostics v_affected=row_count;
    select count(*) into remaining from public.interest_requests r where app_private.interest_request_retention_due(r);
  when 'deletionReceiptsDeleted' then
    with batch as materialized (
      select ctid from public.account_deletion_requests where (status='completed' and retention_until < now()) or (user_id is null and updated_at < now()-interval '30 days') limit p_limit for update skip locked
    )
    delete from public.account_deletion_requests as target
    using batch where target.ctid=batch.ctid;
    get diagnostics v_affected=row_count;
    select count(*) into remaining from public.account_deletion_requests where (status='completed' and retention_until < now()) or (user_id is null and updated_at < now()-interval '30 days');
  end case;
  update app_private.retention_run_state set last_succeeded_at=now(),affected=v_affected where class=p_class;
  return jsonb_build_object('affected',v_affected,'remaining',remaining);
end $$;
