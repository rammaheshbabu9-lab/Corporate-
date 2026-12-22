import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  try {
    const { username, password = "", download = false } = await req.json();
    if (typeof username !== "string" || !/^[a-z0-9_]{3,30}$/i.test(username)) {
      return Response.json({ error: "Invalid profile" }, { status: 400, headers: corsHeaders });
    }
    const url = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
    const { data: path, error: accessError } = await admin.rpc("get_resume_path_for_access", {
      profile_username: username.toLowerCase(), supplied_password: password
    });
    if (accessError || !path) return Response.json({ error: "Profile password incorrect or resume unavailable." }, { status: 403, headers: corsHeaders });
    const options = download ? { download: "NTITY-Resume.pdf" } : { download: false };
    const { data, error } = await admin.storage.from("profile-assets").createSignedUrl(path, 90, options);
    if (error || !data?.signedUrl) return Response.json({ error: "Could not create resume link." }, { status: 500, headers: corsHeaders });
    return Response.json({ signedUrl: data.signedUrl }, { headers: corsHeaders });
  } catch (_error) {
    return Response.json({ error: "Invalid request." }, { status: 400, headers: corsHeaders });
  }
});
