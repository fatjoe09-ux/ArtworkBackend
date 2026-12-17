import { createSupabaseUserClient } from "../services/supabaseUserClient.js";

export async function requireAuth(req, res, next) {
  const authorization = req.headers.authorization || "";
  const accessToken = authorization.match(/^Bearer\s+(.+)$/i)?.[1];

  if (!accessToken) {
    return res.status(401).json({ error: "Sign in to continue." });
  }

  try {
    const supabase = createSupabaseUserClient(accessToken);
    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error || !data.user) {
      return res.status(401).json({
        error: "Your session is invalid or has expired. Please sign in again.",
      });
    }

    req.user = data.user;
    req.supabase = supabase;
    next();
  } catch (error) {
    console.error("Authentication failed:", error.message);
    return res.status(401).json({ error: "Could not verify your session." });
  }
}