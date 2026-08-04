/* ===== Jàng — synchronisation en ligne (Supabase) =====
 * Le compte en ligne (e-mail + mot de passe) stocke tout le profil du
 * chasseur (toutes les langues) dans les métadonnées utilisateur : on se
 * connecte depuis n'importe quel appareil et on retrouve sa progression.
 * La clé « anon » ci-dessous est publique par conception (Supabase la
 * destine au navigateur) ; les comptes sont protégés par mot de passe.
 */

const CLOUD = (() => {
  const BASE = "https://quiqozjyriogarmhitud.supabase.co/auth/v1";
  const ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF1aXFvemp5cmlvZ2FybWhpdHVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU4MzQyNjIsImV4cCI6MjEwMTQxMDI2Mn0.NwHuqHaAm5KCu0zG-FWZM_l9sNucDydZ6cGEOZswbSs";
  const SESSION_KEY = "jang-cloud-session";

  let session = null;
  try {
    session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch (e) { session = null; }

  function storeSession(s) {
    session = s ? {
      access_token: s.access_token,
      refresh_token: s.refresh_token,
      email: (s.user && s.user.email) || (session && session.email) || null
    } : null;
    try {
      if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) { /* stockage indisponible */ }
  }

  async function api(path, options = {}, withAuth = false) {
    const headers = {
      "apikey": ANON_KEY,
      "Content-Type": "application/json",
      ...(withAuth && session ? { "Authorization": "Bearer " + session.access_token } : {})
    };
    const res = await fetch(BASE + path, { ...options, headers });
    let body = null;
    try { body = await res.json(); } catch (e) { /* réponse vide */ }
    return { ok: res.ok, status: res.status, body };
  }

  async function refresh() {
    if (!session || !session.refresh_token) return false;
    const r = await api("/token?grant_type=refresh_token", {
      method: "POST",
      body: JSON.stringify({ refresh_token: session.refresh_token })
    });
    if (r.ok && r.body && r.body.access_token) { storeSession(r.body); return true; }
    storeSession(null);
    return false;
  }

  /* Requête authentifiée avec rafraîchissement automatique du jeton. */
  async function authed(path, options) {
    let r = await api(path, options, true);
    if (r.status === 401 && await refresh()) r = await api(path, options, true);
    return r;
  }

  function frenchError(body, fallback) {
    const msg = (body && (body.msg || body.message || body.error_description)) || "";
    if (/already registered|already exists/i.test(msg)) return "Cet e-mail a déjà un compte en ligne.";
    if (/invalid login credentials/i.test(msg)) return "E-mail ou mot de passe incorrect.";
    if (/at least|password/i.test(msg)) return "Mot de passe trop court pour le compte en ligne (6 caractères minimum).";
    if (/unable to validate email|invalid format/i.test(msg)) return "Cet e-mail ne semble pas valide.";
    if (/rate limit|too many/i.test(msg)) return "Trop de tentatives : réessaie dans quelques minutes.";
    return msg || fallback;
  }

  return {
    hasSession: () => Boolean(session && session.access_token),
    email: () => (session && session.email) || null,

    async signup(email, password, profileObj) {
      const r = await api("/signup", {
        method: "POST",
        body: JSON.stringify({ email, password, data: { profile: profileObj } })
      });
      if (!r.ok || !r.body || !r.body.access_token) {
        return { ok: false, error: frenchError(r.body, "Création du compte en ligne impossible.") };
      }
      storeSession(r.body);
      return { ok: true };
    },

    async login(email, password) {
      const r = await api("/token?grant_type=password", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      if (!r.ok || !r.body || !r.body.access_token) {
        return { ok: false, error: frenchError(r.body, "Connexion impossible.") };
      }
      storeSession(r.body);
      const profile = r.body.user && r.body.user.user_metadata && r.body.user.user_metadata.profile;
      return { ok: true, profile: profile || null };
    },

    async fetchProfile() {
      const r = await authed("/user", { method: "GET" });
      if (!r.ok || !r.body) return null;
      return (r.body.user_metadata && r.body.user_metadata.profile) || null;
    },

    async pushProfile(profileObj) {
      const r = await authed("/user", {
        method: "PUT",
        body: JSON.stringify({ data: { profile: profileObj } })
      });
      return r.ok;
    },

    async logout() {
      try { await authed("/logout", { method: "POST" }); } catch (e) { /* hors ligne */ }
      storeSession(null);
    }
  };
})();
