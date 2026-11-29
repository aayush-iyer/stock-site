// ===== Supabase connection (accounts + saving your practice data) =====
// The URL and publishable key are MEANT to be public: every visitor's browser can see them.
// What keeps data safe is Row Level Security in the database (each user can only reach their own row).
// NEVER put the "secret" / "service_role" key here: that one bypasses all security.
const SUPABASE_URL = "https://dtxxxsfsusmfozkhvdgw.supabase.co";
const SUPABASE_KEY = "sb_publishable_qwlp3kiXc1UI4MSwLOTbgw_wZaJHRJt";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);