// App settings that are safe to publish. Loaded before everything else.
// The Supabase Project URL and anon (publishable) key are designed to sit in a web app:
// what each person can see is enforced by Supabase, not by keeping these secret.
// Never put the service_role / secret key here.
window.BIBLE_CONFIG = {
  supabaseUrl: "https://cyelhrnrfbtfpeyrcxkv.supabase.co",
  supabaseAnonKey: "sb_publishable_KxpSSotz-ak6XXOE92nSKQ_cypwLp7m",
  // The first-time password you give each new family member. The app makes them replace it
  // right after their first sign-in and never accepts it as a new password.
  starterPassword: "biblestudy",
};
// Always use the private (https) address, so Safari never shows "Not Secure" and nobody types a
// password on an open page. (A copy running on your own computer is left alone.)
if (location.protocol === "http:" && location.hostname.includes(".") && !/^[\d.]+$/.test(location.hostname)) location.replace(`https:${location.href.slice(5)}`);
// With sign-in on, hide the app until someone is signed in (no flash of the app first).
if (window.BIBLE_CONFIG.supabaseUrl && window.BIBLE_CONFIG.supabaseAnonKey) document.documentElement.classList.add("auth-wait");
