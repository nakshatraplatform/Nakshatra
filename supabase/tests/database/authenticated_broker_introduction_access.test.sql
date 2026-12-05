begin;
create extension if not exists pgtap with schema extensions;
set search_path = public, extensions;
\ir auth-fixtures.psql
select plan(99);

select has_column('app_private','broker_introductions','recipient_broker_client_id','an Introduction pins its second customer relationship');
select has_column('app_private','broker_introductions','recipient_portfolio_version_id','an Introduction pins the second customer portfolio version');
select has_column('app_private','broker_introductions','source_response','the first customer has an independent response');
select has_function('public','resolve_broker_introduction_recipients',array['text','text'],'eligible customer discovery is server-authorized');
select has_function('public','create_identity_bound_broker_introduction',array['text','text','text','text'],'bilateral Introduction creation exists');
select has_function('public','resolve_received_broker_introductions',array[]::text[],'the customer dashboard projection exists');
select has_column('app_private','notification_outbox','broker_introduction_id','notification jobs can retain a private Introduction association');
select has_function('public','complete_relationship_notification_outbox',array['text','integer','boolean','text','boolean'],'relationship notification completion is fenced by the claimed attempt');
select has_function('public','requeue_failed_relationship_notifications',array['integer'],'failed relationship notifications have an explicit recovery command');
select has_function('public','requeue_failed_relationship_notification',array['text','boolean'],'one uncertain provider outcome has an explicit operator recovery command');
select has_function('public','broker_notification_recipient_is_current',array['uuid','uuid','text'],'delivery revalidates the stored recipient against current ownership or membership');
select ok(not has_function_privilege('authenticated','public.claim_relationship_notification_outbox(integer)','execute'),'customers and brokers cannot claim notification work');
select ok(not has_function_privilege('authenticated','public.broker_notification_recipient_is_current(uuid,uuid,text)','execute'),'customers and brokers cannot probe notification recipients');
select ok(not has_function_privilege('authenticated','public.requeue_failed_relationship_notification(text,boolean)','execute'),'customers and brokers cannot recover terminal notification jobs');
select ok(not has_function_privilege('authenticated','public.create_broker_introduction(text,text,text,jsonb,text,text,text,text,text)','execute'),'authenticated callers cannot create legacy device-pass introductions');
select ok(not has_function_privilege('anon','public.resolve_broker_introduction(text,text)','execute'),'anonymous URL possession grants no broker profile access');

select pg_temp.create_auth_actor('78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001','broker@nak78.test');
select pg_temp.create_auth_actor('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002','customer-a@nak78.test');
select pg_temp.create_auth_actor('78000000-0000-4000-8000-000000000003','78100000-0000-4000-8000-000000000003','customer-b@nak78.test');
select pg_temp.create_auth_actor('78000000-0000-4000-8000-000000000004','78100000-0000-4000-8000-000000000004','unrelated@nak78.test');

insert into public.organizations(id,type,name,slug,status,created_by) values
  ('78200000-0000-4000-8000-000000000001','matchmaker_agency','NAK-78 Agency','nak-78-agency','active','78000000-0000-4000-8000-000000000001'),
  ('78200000-0000-4000-8000-000000000002','matchmaker_agency','Other Agency','nak-78-other-agency','active','78000000-0000-4000-8000-000000000001');
insert into public.organization_members(id,organization_id,user_id,role,status) values
  ('78300000-0000-4000-8000-000000000001','78200000-0000-4000-8000-000000000001','78000000-0000-4000-8000-000000000001','owner','active');
insert into public.entitlements(id,organization_id,feature_key,feature_value,source) values
  ('78400000-0000-4000-8000-000000000001','78200000-0000-4000-8000-000000000001','brokerdesk.enabled','true'::jsonb,'nak-78-test');

insert into public.candidates(id,primary_owner_user_id,display_name,gender,created_by) values
  ('78500000-0000-4000-8000-000000000001','78000000-0000-4000-8000-000000000002','Customer A','male','78000000-0000-4000-8000-000000000002'),
  ('78500000-0000-4000-8000-000000000002','78000000-0000-4000-8000-000000000003','Customer B','female','78000000-0000-4000-8000-000000000003'),
  ('78500000-0000-4000-8000-000000000003','78000000-0000-4000-8000-000000000004','Other Customer','female','78000000-0000-4000-8000-000000000004');
update app_private.identity_verification_subjects
set status='verified',verified_at=pg_catalog.now()-interval '1 day',expires_at=pg_catalog.now()+interval '1 year'
where candidate_id in ('78500000-0000-4000-8000-000000000001','78500000-0000-4000-8000-000000000002');

insert into public.portfolios(id,user_id,candidate_id,draft_data,published_data,is_published,expires_at) values
  ('78600000-0000-4000-8000-000000000001','78000000-0000-4000-8000-000000000002','78500000-0000-4000-8000-000000000001',pg_temp.complete_portfolio_draft('{"personal":{"name":"Customer A"},"contact":{"phone":"+91 9000000001"}}'::jsonb),'{"personal":{"name":"Customer A"},"contact":{"phone":"+91 9000000001"}}',false,pg_catalog.now()+interval '90 days'),
  ('78600000-0000-4000-8000-000000000002','78000000-0000-4000-8000-000000000003','78500000-0000-4000-8000-000000000002',pg_temp.complete_portfolio_draft('{"personal":{"name":"Customer B"},"education":{"qualification_level":"Doctorate"},"contact":{"phone":"+91 9000000002"}}'::jsonb),'{"personal":{"name":"Customer B","gender":"female","region_code":"IN-KA","country_code":"IN","city":"Bengaluru","current_location":"Bengaluru, Karnataka, India","dob":"1995-06-01"},"vitals":{"height":"5''6\""},"education":{"qualification_level":"Bachelor''s Degree"},"astrology":{"rashi":"kanya","nakshatra":"Hasta"},"contact":{"phone":"+91 9000000002"}}',false,pg_catalog.now()+interval '90 days'),
  ('78600000-0000-4000-8000-000000000003','78000000-0000-4000-8000-000000000004','78500000-0000-4000-8000-000000000003',pg_temp.complete_portfolio_draft('{"personal":{"name":"Other Customer"}}'::jsonb),'{"personal":{"name":"Other Customer"}}',false,pg_catalog.now()+interval '90 days');
insert into public.portfolio_media (
  portfolio_id,candidate_id,media_type,storage_path,visibility,sort_order
) values
  ('78600000-0000-4000-8000-000000000001','78500000-0000-4000-8000-000000000001','hero','78000000-0000-4000-8000-000000000002/78600000-0000-4000-8000-000000000001/hero.webp','public',0),
  ('78600000-0000-4000-8000-000000000002','78500000-0000-4000-8000-000000000002','hero','78000000-0000-4000-8000-000000000003/78600000-0000-4000-8000-000000000002/hero.webp','public',0);
update public.portfolio_media
set thumbnail_path='78000000-0000-4000-8000-000000000003/78600000-0000-4000-8000-000000000002/hero-thumb.webp'
where portfolio_id='78600000-0000-4000-8000-000000000002';
select pg_temp.prime_paid_publication(
  '78600000-0000-4000-8000-000000000001',
  (select draft_data from public.portfolios where id='78600000-0000-4000-8000-000000000001')
);
select pg_temp.prime_paid_publication(
  '78600000-0000-4000-8000-000000000002',
  (select draft_data from public.portfolios where id='78600000-0000-4000-8000-000000000002')
);
update public.portfolios
set is_published=true
where id in (
  '78600000-0000-4000-8000-000000000001',
  '78600000-0000-4000-8000-000000000002'
);
insert into app_private.portfolio_disclosure_versions(id,portfolio_id,candidate_id,version_number,public_data,complete_data,template_id,published_at,public_media) values
  ('78700000-0000-4000-8000-000000000001','78600000-0000-4000-8000-000000000001','78500000-0000-4000-8000-000000000001',1,'{"personal":{"name":"Public A"}}','{"personal":{"name":"Customer A"},"contact":{"phone":"+91 9000000001"}}',1,pg_catalog.now(),'[]'),
  ('78700000-0000-4000-8000-000000000002','78600000-0000-4000-8000-000000000002','78500000-0000-4000-8000-000000000002',1,'{"personal":{"name":"Public B"}}','{"personal":{"name":"Customer B"},"contact":{"phone":"+91 9000000002"}}',1,pg_catalog.now(),(select jsonb_build_array(jsonb_build_object(
    'key',media.id,'accessPath',media.storage_path,'presentation','clear','mediaType','hero'
  )) from public.portfolio_media media where media.portfolio_id='78600000-0000-4000-8000-000000000002')),
  ('78700000-0000-4000-8000-000000000003','78600000-0000-4000-8000-000000000003','78500000-0000-4000-8000-000000000003',1,'{"personal":{"name":"Other Customer"}}','{"personal":{"name":"Other Customer"}}',1,pg_catalog.now(),'[]');

insert into public.broker_clients(id,organization_id,candidate_id,introduced_by,starts_at,relationship_status) values
  ('78800000-0000-4000-8000-000000000001','78200000-0000-4000-8000-000000000001','78500000-0000-4000-8000-000000000001','78000000-0000-4000-8000-000000000001',pg_catalog.now()-interval '1 day','active'),
  ('78800000-0000-4000-8000-000000000002','78200000-0000-4000-8000-000000000001','78500000-0000-4000-8000-000000000002','78000000-0000-4000-8000-000000000001',pg_catalog.now()-interval '1 day','active'),
  ('78800000-0000-4000-8000-000000000003','78200000-0000-4000-8000-000000000002','78500000-0000-4000-8000-000000000003','78000000-0000-4000-8000-000000000001',pg_catalog.now()-interval '1 day','active');
insert into app_private.broker_client_mandates(id,organization_id,broker_client_id,purpose,permitted_capabilities,evidence_reference,consent_version,customer_approved_by,starts_at,ends_at) values
  ('78900000-0000-4000-8000-000000000001','78200000-0000-4000-8000-000000000001','78800000-0000-4000-8000-000000000001','NAK-78 source',array['customers.read','introductions.create','introductions.send']::app_private.brokerdesk_capability[],'nak78-a','broker-representation-v2','78000000-0000-4000-8000-000000000002',pg_catalog.now()-interval '1 day',pg_catalog.now()+interval '1 year'),
  ('78900000-0000-4000-8000-000000000002','78200000-0000-4000-8000-000000000001','78800000-0000-4000-8000-000000000002','NAK-78 recipient',array['customers.read','introductions.create','introductions.send']::app_private.brokerdesk_capability[],'nak78-b','broker-representation-v2','78000000-0000-4000-8000-000000000003',pg_catalog.now()-interval '1 day',pg_catalog.now()+interval '1 year');

create temporary table nak78_refs as
select organization.workspace_ref,
  (select relationship_ref from public.broker_clients where id='78800000-0000-4000-8000-000000000001') source_ref,
  (select relationship_ref from public.broker_clients where id='78800000-0000-4000-8000-000000000002') recipient_ref,
  (select relationship_ref from public.broker_clients where id='78800000-0000-4000-8000-000000000003') other_agency_ref
from public.organizations organization where organization.id='78200000-0000-4000-8000-000000000001';
create temporary table nak78_created(data jsonb);
grant select on nak78_refs to authenticated;
grant select,insert on nak78_created to authenticated;

select ok(public.resolve_broker_discovery_photo((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),(select recipient_ref from nak78_refs),'78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001') like '%/hero-thumb.webp','a scoped live broker session resolves the published thumbnail');
select is(public.resolve_broker_discovery_photo((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),(select other_agency_ref from nak78_refs),'78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001'),null::text,'another company has no photo locator');
select is(public.resolve_broker_discovery_photo((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),(select recipient_ref from nak78_refs),'78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000004'),null::text,'the broker photo locator requires a matching session');
savepoint photo_visibility;
update public.portfolio_media set visibility='approved_only' where portfolio_id='78600000-0000-4000-8000-000000000002';
select is(app_private.broker_discovery_photo('78600000-0000-4000-8000-000000000002'),null::text,'removing live public visibility hides the previously published photo');
rollback to savepoint photo_visibility;
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001');
select is(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{}')->'profiles'->0->>'displayName','Customer B','broker search derives its card from published data');
select is(jsonb_array_length(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{}')->'profiles'),1,'search excludes the source and other companies');
select is(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select other_agency_ref from nak78_refs),'{}'),'{"available":false}'::jsonb,'another company cannot be used as the search source');
select is(jsonb_array_length(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{"qualification":"Doctorate"}')->'profiles'),0,'search ignores a matching private draft qualification');
select is(jsonb_array_length(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{"gender":"female","minInches":66,"maxInches":66,"regionCode":"IN-KA","city":"Bengaluru","qualification":"Bachelor''s Degree","rashi":"kanya","nakshatra":"Hasta"}')->'profiles'),1,'all six filters combine and exact height bounds include five foot six');
select is(jsonb_array_length(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{"minInches":67}')->'profiles'),0,'minimum height excludes shorter profiles');
select is(jsonb_array_length(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{"regionCode":"US-CA","city":"Bengaluru"}')->'profiles'),0,'city alone cannot match another country and state');
select is(jsonb_array_length(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{}',(select recipient_ref from nak78_refs))->'profiles'),0,'the cursor advances past its reference');
select is(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{"gotra":"any"}'),'{"available":false}'::jsonb,'gotra is excluded from the accepted filter interface');
select is(public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{"minInches":67,"maxInches":66}'),'{"available":false}'::jsonb,'reversed height bounds are rejected');
select ok((public.search_broker_introduction_profiles((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),'{}')->'profiles'->0->>'hasPhoto')::boolean,'authorized cards advertise their permitted thumbnail');
select is(public.resolve_broker_introduction_recipients((select workspace_ref from nak78_refs),(select source_ref from nak78_refs))->'recipients'->0->>'relationshipRef',(select recipient_ref from nak78_refs),'the broker sees the other eligible verified customer dynamically');
reset role;
update public.candidates
set primary_owner_user_id='78000000-0000-4000-8000-000000000002'
where id='78500000-0000-4000-8000-000000000002';
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001');
select is(pg_catalog.jsonb_array_length(public.resolve_broker_introduction_recipients((select workspace_ref from nak78_refs),(select source_ref from nak78_refs))->'recipients'),0,'candidate records controlled by the same account are not offered as independent recipients');
select is(public.create_identity_bound_broker_introduction((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),(select recipient_ref from nak78_refs),'nak78-shared-owner-0001'),'{"available":false}'::jsonb,'one account cannot control both sides of an Introduction');
reset role;
update public.candidates
set primary_owner_user_id='78000000-0000-4000-8000-000000000003'
where id='78500000-0000-4000-8000-000000000002';
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001');
select is(public.create_identity_bound_broker_introduction((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),(select other_agency_ref from nak78_refs),'nak78-cross-agency-0001'),'{}'::jsonb || '{"available":false}'::jsonb,'a relationship from another agency cannot become a participant');
insert into nak78_created(data) select public.create_identity_bound_broker_introduction((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),(select recipient_ref from nak78_refs),'nak78-create-pair-0001');
select is((select data->>'status' from nak78_created),'created','the broker creates one bilateral Introduction');
select is(public.create_identity_bound_broker_introduction((select workspace_ref from nak78_refs),(select recipient_ref from nak78_refs),(select source_ref from nak78_refs),'nak78-reversed-pair-0001'),'{"available":false}'::jsonb,'the same agency cannot create a reversed duplicate while the pair is active');
reset role;
select ok((select access_model='identity_bound' and recipient_portfolio_version_id is not null from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)),'both participant identities and portfolio versions are pinned');
update public.candidates
set primary_owner_user_id='78000000-0000-4000-8000-000000000002'
where id='78500000-0000-4000-8000-000000000002';
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001');
select is(public.mark_broker_introduction_shared((select workspace_ref from nak78_refs),(select data->>'introductionRef' from nak78_created),1),'{"available":false}'::jsonb,'the broker cannot activate an Introduction after both participants collapse onto one owner account');
reset role;
update public.candidates
set primary_owner_user_id='78000000-0000-4000-8000-000000000003'
where id='78500000-0000-4000-8000-000000000002';
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001');
select is(public.mark_broker_introduction_shared((select workspace_ref from nak78_refs),(select data->>'introductionRef' from nak78_created),1)->>'status','shared','the broker activates the Introduction');
reset role;
select is(public.resolve_broker_introduction_share_brand((select data->>'introductionRef' from nak78_created)),'NAK-78 Agency','a shared link resolves only its company label');
select is(public.resolve_broker_introduction_share_brand('bir_' || repeat('0',32)),null::text,'an unknown reference has no brand data');
select ok(not has_function_privilege('anon','public.resolve_broker_introduction_share_brand(text,boolean)','execute'),'anonymous callers cannot query the storage-side branding RPC');
select ok(not has_function_privilege('authenticated','public.resolve_broker_discovery_photo(text,text,text,uuid,uuid)','execute'),'broker sessions cannot fetch raw photo paths');
select is((select count(*)::integer from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_introduction_ready'),2,'sharing enqueues one durable notification for each customer');
select ok((select pg_catalog.bool_and(not (payload ?| array['name','email','phone','response','contact','portfolio'])) from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_introduction_ready'),'customer notification payloads contain no profile, contact, email, or response data');
create temporary table nak80_current_intro as
select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created);
grant select on nak80_current_intro to service_role;
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select ok(public.broker_notification_recipient_is_current((select id from nak80_current_intro),'78000000-0000-4000-8000-000000000002','broker_introduction_ready'),'the worker accepts a customer who still owns one selected candidate');
reset role;
update public.candidates
set primary_owner_user_id='78000000-0000-4000-8000-000000000002'
where id='78500000-0000-4000-8000-000000000002';
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002');
select is(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null),'{"available":false}'::jsonb,'an ownership change that collapses both participants onto one account fails closed');
select is(public.respond_to_broker_introduction((select data->>'introductionRef' from nak78_created),'','accepted','Interested',true),'{"available":false}'::jsonb,'collapsed ownership cannot submit either participant response');
select is(pg_catalog.jsonb_array_length(public.resolve_received_broker_introductions()->'introductions'),0,'collapsed ownership hides the Introduction from the customer dashboard');
reset role;
update public.candidates
set primary_owner_user_id='78000000-0000-4000-8000-000000000003'
where id='78500000-0000-4000-8000-000000000002';
set local role authenticated;

select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000004','78100000-0000-4000-8000-000000000004');
select is(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null),'{"available":false}'::jsonb,'an unrelated signed-in customer learns nothing from the URL');
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002');
select ok(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)#>>'{data,personal,name}'='Customer B' and not (public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)->'data'?'contact'),'Customer A sees Customer B Broker Standard Profile without Protected Contact');
select is(public.respond_to_broker_introduction((select data->>'introductionRef' from nak78_created),'','accepted','Interested',false),'{"available":false}'::jsonb,'Interested is rejected without explicit Complete Portfolio consent');
reset role;
select is((select source_response from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)),null,'failed consent validation writes no response');
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002');
select is(public.respond_to_broker_introduction((select data->>'introductionRef' from nak78_created),'','accepted','Interested',true)->>'response','accepted','Customer A records an independent response');
select is(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)->>'disclosureLevel','broker_standard','one Interested response does not release Complete Portfolio');
reset role;
select is((select count(*)::integer from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_introduction_response'),1,'one customer response creates one broker notification');
select is((select recipient_user_id from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_introduction_response'),'78000000-0000-4000-8000-000000000001'::uuid,'the response notification goes only to the broker who created the Introduction');
select ok((select not (payload ?| array['response','comment','name','email','phone','contact','portfolio']) from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_introduction_response'),'the broker email job does not contain the response or customer profile data');
update app_private.broker_introductions
set source_complete_access_confirmed_at=null
where introduction_ref=(select data->>'introductionRef' from nak78_created);
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000003','78100000-0000-4000-8000-000000000003');
select ok(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)#>>'{data,personal,name}'='Customer A' and not (public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)->'data'?'contact'),'Customer B sees Customer A Broker Standard Profile without Protected Contact');
select is(public.respond_to_broker_introduction((select data->>'introductionRef' from nak78_created),'','accepted','Interested',true)->>'response','accepted','the second confirmed acceptance records Customer B response');
select ok(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)->>'disclosureLevel'='broker_standard' and not (public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)->'data'?'contact'),'a pre-migration Interested response cannot release Protected Contact without that participant confirming the new meaning');
select is(public.respond_to_broker_introduction((select data->>'introductionRef' from nak78_created),'','accepted','Interested',true)->>'disclosureLevel','broker_standard','an identical confirmed retry cannot bypass the other participant missing consent');
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002');
select is(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)->>'completeAccessConfirmed','false','the migrated participant is told that the old Interested response lacks Complete-access consent');
select is(public.respond_to_broker_introduction((select data->>'introductionRef' from nak78_created),'','accepted','Interested',true)->>'disclosureLevel','complete','the migrated participant can explicitly confirm the unchanged Interested response and start mutual access');
reset role;
select ok((select source_response='accepted' and response='accepted' and mutual_interest_confirmed_at is not null from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)),'the two accepted responses and mutual-interest time remain independently auditable');
select ok((select complete_access_expires_at between mutual_interest_confirmed_at+interval '29 days 23 hours' and mutual_interest_confirmed_at+interval '30 days 1 hour' from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)),'mutual interest grants 30 days of Complete access');
select is((select count(*)::integer from app_private.broker_introduction_events where introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and event_type='mutual_access_granted'),1,'mutual Complete access has one explicit audit event');
select is((select count(*)::integer from app_private.broker_introduction_events where introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and event_type='response_submitted'),2,'an idempotent retry does not duplicate response events');
select is((select count(*)::integer from app_private.broker_introduction_events where introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and event_type='complete_access_confirmed'),1,'a migrated acceptance records one distinct consent-confirmation event');
select is((select count(*)::integer from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_mutual_interest'),2,'mutual interest enqueues one Complete-access notification for each customer');
select ok((select pg_catalog.bool_and(not (payload ?| array['name','email','phone','response','contact','portfolio'])) from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_mutual_interest'),'mutual-interest jobs contain only opaque routing context');
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002');
select ok(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)->>'disclosureLevel'='complete' and public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)#>>'{data,contact,phone}'='+91 9000000002','Customer A receives Customer B pinned Complete Portfolio with Protected Contact');
reset role;
insert into app_private.portfolio_disclosure_versions(portfolio_id,candidate_id,version_number,public_data,complete_data,template_id,published_at) values
  ('78600000-0000-4000-8000-000000000002','78500000-0000-4000-8000-000000000002',2,'{"personal":{"name":"Public B updated"}}','{"personal":{"name":"Customer B updated"},"contact":{"phone":"+91 9999999999"}}',1,pg_catalog.now()+interval '1 second');
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002');
select is(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)#>>'{data,contact,phone}','+91 9000000002','later portfolio versions do not change pinned Complete access');
reset role;
update app_private.broker_introductions
set created_at=pg_catalog.now()-interval '16 days',expires_at=pg_catalog.now()-interval '1 second'
where introduction_ref=(select data->>'introductionRef' from nak78_created);
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002');
select is(public.resolve_broker_introduction((select data->>'introductionRef' from nak78_created),null)->>'disclosureLevel','complete','30-day Complete access continues after the separate response deadline');
reset role;

update app_private.broker_introductions
set mutual_interest_confirmed_at=pg_catalog.now()-interval '31 days',
  complete_access_expires_at=pg_catalog.now()-interval '1 day'
where introduction_ref=(select data->>'introductionRef' from nak78_created);
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is((public.run_broker_introduction_maintenance()->>'notificationsQueued')::integer,2,'maintenance queues Complete-access expiry for both customers');
reset role;
select is((select count(*)::integer from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_complete_access_expired'),2,'Complete-access expiry has exactly two customer jobs');
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is((public.run_broker_introduction_maintenance()->>'notificationsQueued')::integer,0,'repeated maintenance does not duplicate Complete-access expiry jobs');
reset role;

update public.broker_clients set relationship_status='paused' where id='78800000-0000-4000-8000-000000000002';
select ok((select revoked_at is not null from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)),'pausing either participant relationship revokes the disclosure');
select is((select count(*)::integer from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak78_created)) and notification_type='broker_introduction_revoked'),2,'revocation enqueues one terminal notification for each customer');
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001');
select is(public.resolve_broker_introductions((select workspace_ref from nak78_refs),(select source_ref from nak78_refs))#>>'{introductions,0,status}','revoked','a broker reload projects a revoked responded Introduction as revoked');
select is(public.resolve_broker_introductions((select workspace_ref from nak78_refs),(select source_ref from nak78_refs))#>>'{introductions,0,completeAccessExpiresAt}',null,'a broker reload does not present revoked Complete access as active');
reset role;

update public.broker_clients set relationship_status='active' where id='78800000-0000-4000-8000-000000000002';
create temporary table nak80_expiring(data jsonb);
grant select,insert on nak80_expiring to authenticated;
set local role authenticated;
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000001','78100000-0000-4000-8000-000000000001');
insert into nak80_expiring(data) select public.create_identity_bound_broker_introduction((select workspace_ref from nak78_refs),(select source_ref from nak78_refs),(select recipient_ref from nak78_refs),'nak80-expiring-pair-0001');
select is((select data->>'status' from nak80_expiring),'created','a new round may start after the earlier pair was revoked');
select is(public.mark_broker_introduction_shared((select workspace_ref from nak78_refs),(select data->>'introductionRef' from nak80_expiring),1)->>'status','shared','the replacement Introduction can be shared');
select pg_temp.set_authenticated_claims('78000000-0000-4000-8000-000000000002','78100000-0000-4000-8000-000000000002');
select is(public.respond_to_broker_introduction((select data->>'introductionRef' from nak80_expiring),'','declined','',false)->>'response','declined','one participant can decline before the response window expires');
reset role;
update app_private.broker_introductions
set created_at=pg_catalog.now()-interval '16 days',expires_at=pg_catalog.now()-interval '1 second'
where introduction_ref=(select data->>'introductionRef' from nak80_expiring);
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is((public.run_broker_introduction_maintenance()->>'processed')::integer,1,'maintenance closes a partially answered response window exactly once');
reset role;
select is((select count(*)::integer from app_private.notification_outbox where broker_introduction_id=(select id from app_private.broker_introductions where introduction_ref=(select data->>'introductionRef' from nak80_expiring)) and notification_type='broker_introduction_expired'),2,'response-window expiry notifies both customers without becoming a rejection');

create temporary table nak80_notification_job as
select notification_ref from app_private.notification_outbox
where broker_introduction_id=(
  select id from app_private.broker_introductions
  where introduction_ref=(select data->>'introductionRef' from nak78_created)
) and notification_type='broker_introduction_response'
order by id
limit 1;
grant select on nak80_notification_job to service_role;
update app_private.notification_outbox
set status='processing',attempt_count=1,first_attempt_at=pg_catalog.now(),lease_expires_at=pg_catalog.now()+interval '5 minutes'
where notification_ref=(select notification_ref from nak80_notification_job);
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.complete_relationship_notification_outbox((select notification_ref from nak80_notification_job),1,false,'EMAIL_NOT_CONFIGURED',false),'failed','a non-retryable provider configuration failure becomes terminal immediately');
reset role;
select is((select status from app_private.notification_outbox where notification_ref=(select notification_ref from nak80_notification_job)),'failed','the terminal failure remains durable for operator recovery');
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.requeue_failed_relationship_notifications(1),1,'the service-role recovery command requeues one corrected terminal failure');
reset role;
update app_private.notification_outbox
set status='processing',attempt_count=2,lease_expires_at=pg_catalog.now()+interval '5 minutes'
where notification_ref=(select notification_ref from nak80_notification_job);
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.complete_relationship_notification_outbox((select notification_ref from nak80_notification_job),1,false,'EMAIL_RATE_LIMITED',true),'unavailable','a stale worker cannot complete a reclaimed attempt');
reset role;
select ok((select status='processing' and attempt_count=2 from app_private.notification_outbox where notification_ref=(select notification_ref from nak80_notification_job)),'a stale attempt leaves the current claim unchanged');
update app_private.notification_outbox
set lease_expires_at=pg_catalog.now()-interval '1 second'
where notification_ref=(select notification_ref from nak80_notification_job);
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.complete_relationship_notification_outbox((select notification_ref from nak80_notification_job),2,false,'EMAIL_RATE_LIMITED',true),'unavailable','a worker cannot complete after its lease expires');
reset role;
select ok((select status='processing' and attempt_count=2 from app_private.notification_outbox where notification_ref=(select notification_ref from nak80_notification_job)),'an expired completion leaves the job available for a fresh claim');
update app_private.notification_outbox
set status='processing',attempt_count=1,first_attempt_at=pg_catalog.now(),lease_expires_at=pg_catalog.now()+interval '5 minutes'
where notification_ref=(select notification_ref from nak80_notification_job);
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.complete_relationship_notification_outbox((select notification_ref from nak80_notification_job),1,false,'EMAIL_RATE_LIMITED',true),'queued','a retryable provider failure is returned to the bounded queue');
reset role;
select ok((select status='queued' and attempt_count=1 and available_at>pg_catalog.now() from app_private.notification_outbox where notification_ref=(select notification_ref from nak80_notification_job)),'retry scheduling preserves the attempt count and applies a future backoff');

update app_private.notification_outbox
set status='failed',attempt_count=5,last_error_code='EMAIL_TIMEOUT',lease_expires_at=null
where notification_ref=(select notification_ref from nak80_notification_job);
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.requeue_failed_relationship_notification((select notification_ref from nak80_notification_job),false),'manual_review_required','an uncertain transport outcome cannot be replayed without explicit duplicate-risk acknowledgement');
reset role;
select is((select status from app_private.notification_outbox where notification_ref=(select notification_ref from nak80_notification_job)),'failed','an unacknowledged uncertain outcome stays terminal for operator review');
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select is(public.requeue_failed_relationship_notification((select notification_ref from nak80_notification_job),true),'queued','an operator can requeue one reviewed outage failure explicitly');
reset role;

select * from finish();
rollback;
