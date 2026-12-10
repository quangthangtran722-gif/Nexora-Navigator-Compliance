-- Evidence item e: security counts. READ-ONLY, one statement. Paste into the MIS SQL Editor (or psql on a local build).
-- Companion to docs/mis/quet_quyen_chi_doc.sql (permission scan, rows 1-10).
select json_build_object(
  'tables', (select count(*) from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r'),
  'tables_rls_on', (select count(*) from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and relrowsecurity),
  'policies', (select count(*) from pg_policy p join pg_class c on c.oid = p.polrelid where c.relnamespace = 'public'::regnamespace),
  'functions', (select count(*) from pg_proc where pronamespace = 'public'::regnamespace),
  'security_definer', (select count(*) from pg_proc where pronamespace = 'public'::regnamespace and prosecdef),
  'security_definer_without_fixed_search_path', (select coalesce(json_agg(proname), '[]') from pg_proc
     where pronamespace = 'public'::regnamespace and prosecdef
       and not exists (select 1 from unnest(coalesce(proconfig, '{}')) c where c like 'search_path=%')),
  'security_definer_callable_by_authenticated', (select count(*) from pg_proc
     where pronamespace = 'public'::regnamespace and prosecdef and has_function_privilege('authenticated', oid, 'EXECUTE')),
  'user_triggers', (select count(*) from pg_trigger t join pg_class c on c.oid = t.tgrelid
     where c.relnamespace = 'public'::regnamespace and not t.tgisinternal),
  'lock_triggers', (select json_agg(tgname order by tgname) from pg_trigger where tgname ilike '%khoa%' and not tgisinternal),
  'approve_functions', (select json_agg(proname order by proname) from pg_proc where pronamespace = 'public'::regnamespace and proname like 'approve%'),
  'accounts', (select count(*) from auth.users),
  'accounts_curator', (select count(*) from auth.users where raw_app_meta_data ->> 'nexora_role' = 'curator'),
  'accounts_customer', (select count(*) from auth.users where raw_app_meta_data ->> 'nexora_role' = 'customer'),
  'accounts_role_in_user_metadata', (select count(*) from auth.users where raw_user_meta_data ? 'nexora_role'),
  'vai_duyet_rows', (select count(*) from public.vai_duyet),
  'entities_by_lane', (select json_object_agg(coalesce(luong::text, 'none'), n) from (select luong, count(*) n from public.entities group by 1) x),
  'lane_change_log', (select count(*) from public.vet_chuyen_luong),
  'blocked_action_log', (select count(*) from public.thao_tac_bi_chan),
  'approvals', (select count(*) from public.approvals),
  'approvals_without_reviewer', (select count(*) from public.approvals where nguoi_duyet_id is null)
);
