import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const supabase = createClient(
  'https://ttjfrcflmecttdhcqkaq.supabase.co',
  'sb_publishable_VQzdRVX4VpGiXFtRgV-j3Q_9ocEz-bk'
);

const { data: { session } } = await supabase.auth.getSession();
if (!session) {
  window.location.replace('login.html');
}
