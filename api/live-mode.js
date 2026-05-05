import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { live, device_id } = req.body;
  if (typeof live !== 'boolean' || !device_id)
    return res.status(400).json({ error: 'Missing fields' });
  const { error } = await sb
    .from('device_control')
    .update({ live_mode: live })
    .eq('device_id', device_id);
  if (error) return res.status(500).json({ error: error.message });
  return res.status(200).json({ ok: true, live });
}
