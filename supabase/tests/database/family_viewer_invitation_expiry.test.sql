begin;
create extension if not exists pgtap with schema extensions;
set search_path=public,extensions;
\ir auth-fixtures.psql
select plan(14);

select pg_temp.create_auth_actor('20700000-0000-4000-8000-000000000001',
  '20700000-0000-4000-8000-000000000002','family-expiry-owner@example.test');
insert into public.candidates(id,primary_owner_user_id,display_name,created_by)
values('20700000-0000-4000-8000-000000000003',
  '20700000-0000-4000-8000-000000000001','Expiry fixture',
  '20700000-0000-4000-8000-000000000001');

-- Use distinct synthetic candidates for the batch so the dataset respects
-- the per-candidate roster cap in the application.
insert into public.candidates(id,display_name,created_by)
select ('20710000-0000-4000-8000-'||lpad(n::text,12,'0'))::uuid,
  'Family expiry fixture','20700000-0000-4000-8000-000000000001'
from generate_series(1,11) n;

insert into app_private.candidate_family_viewers(
  id,candidate_id,intended_email_hash,intended_email_hint,display_name,
  relationship_kind,preferred_locale,status,candidate_approved_by,candidate_approved_at
)
select ('20720000-0000-4000-8000-'||lpad(n::text,12,'0'))::uuid,
  ('20710000-0000-4000-8000-'||lpad(((n-1)/10+1)::text,12,'0'))::uuid,
  encode(extensions.digest('family-expiry-audience-'||n,'sha256'),'hex'),
  'pe***@example.test','Expired fixture viewer','parent','en','pending_verification',
  '20700000-0000-4000-8000-000000000001',now()-interval '8 days'
from generate_series(1,102) n;

insert into app_private.candidate_family_viewer_invitations (
  family_viewer_id,token_hash,intended_email_hash,intended_email_hint,invited_by,expires_at,created_at
)
select viewer.id,encode(extensions.digest('family-expiry-token-'||viewer.id::text,'sha256'),'hex'),
  viewer.intended_email_hash,viewer.intended_email_hint,viewer.candidate_approved_by,
  case when viewer.id='20720000-0000-4000-8000-000000000102' then now()+interval '1 day'
    when viewer.id='20720000-0000-4000-8000-000000000101' then now()-interval '1 minute'
    else now()-interval '1 day' end,
  now()-interval '8 days'
from app_private.candidate_family_viewers viewer
where viewer.id::text like '20720000-0000-4000-8000-%';

select ok(not has_function_privilege('authenticated','public.expire_broker_family_viewer_invitations()','execute'),
  'authenticated actors cannot invoke maintenance');
select ok(not has_function_privilege('anon','public.expire_broker_family_viewer_invitations()','execute'),
  'anonymous callers cannot invoke maintenance');

set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.expire_broker_family_viewer_invitations(),100,
  'the maintenance entry point expires at most 100 invitations in a batch');
reset role;

select is((select count(*)::integer from app_private.candidate_family_viewer_invitations
  where family_viewer_id::text like '20720000-0000-4000-8000-%'
    and revoked_at is not null and token_hash is null and intended_email_hash=repeat('0',64)
    and intended_email_hint='Removed' and invited_by is null),100,
  'expired invitation hashes, hints and actor references are cleared');
select is((select count(*)::integer from app_private.candidate_family_viewers
  where id::text like '20720000-0000-4000-8000-%' and status='revoked'
    and intended_email_hash=repeat('0',64) and intended_email_hint='Removed'
    and display_name='Removed family viewer' and preferred_locale is null
    and candidate_approved_by is null and candidate_approved_at is null and row_version=2),100,
  'expired pending roster entries are retired and scrubbed');
select ok((select revoked_at is null and token_hash is not null
  from app_private.candidate_family_viewer_invitations
  where family_viewer_id='20720000-0000-4000-8000-000000000101'),
  'the newer expired invitation is left for the next batch');
select ok((select status='pending_verification' from app_private.candidate_family_viewers
  where id='20720000-0000-4000-8000-000000000102'),'live pending viewer stays pending');
select ok((select revoked_at is null and token_hash is not null from app_private.candidate_family_viewer_invitations
  where family_viewer_id='20720000-0000-4000-8000-000000000102'),'live invitation is untouched');

set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.expire_broker_family_viewer_invitations(),1,
  'the next batch drains the remainder');
select is(public.expire_broker_family_viewer_invitations(),0,
  're-running the worker is idempotent');
reset role;

select is((select count(*)::integer from app_private.brokerdesk_audit_events
  where event_name='family_viewer.invitation_expired'),101,'one event per expired invitation');
select ok(not exists(select 1 from app_private.brokerdesk_audit_events
  where event_name='family_viewer.invitation_expired' and (actor_user_id is not null or safe_details<>'{}')),
  'audit events contain no identity, invitation or token data');
select is((select count(*)::integer from app_private.notification_outbox),0,
  'invitation retention does not create a notification');
select is((select count(*)::integer from public.reveal_grants),0,'personal access grants are untouched');
select * from finish();
rollback;
