// Family sign-in with Supabase: email + password. Only people the organizer added, or who
// joined with the family code, can sign in (public sign-ups are turned off in Supabase). A forgotten password can be
// replaced by emailing a one-time sign-in link, then choosing a new password in Settings.
const cfg = window.BIBLE_CONFIG || {};
export const authEnabled = Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey);
const AUTH_KEY = "bible-study:auth";

// Arriving from an emailed sign-in link? Read the address before the sign-in library tidies it
// away: "signin" means the link worked, "newemail" means it confirmed a new email address, and
// "expired" means it was old or already used.
export const linkArrival = (() => {
  try {
    const h = new URLSearchParams(location.hash.slice(1));
    if (h.get("error_code") || h.get("error")) return "expired";
    if (h.get("access_token") && h.get("type") === "email_change") return "newemail";
    if (h.get("access_token") && /magiclink|recovery|email/.test(h.get("type") || "")) return "signin";
  } catch {
    /* no address to read */
  }
  return null;
})();

// Whichever comes first: the answer, or `fallback` after `ms`. For anything that shouldn't keep
// someone waiting on a slow or missing connection.
export const soon = (promise, ms, fallback) =>
  new Promise((ok, fail) => {
    const timer = setTimeout(() => ok(fallback), ms);
    Promise.resolve(promise)
      .then(ok, fail)
      .finally(() => clearTimeout(timer));
  });

// Supabase's own words for "this sign-in is over" (signed out, removed, or already replaced).
const SIGN_IN_OVER =
  /refresh_token_not_found|refresh_token_already_used|session_not_found|session_expired|user_not_found|user_banned|invalid_grant|invalid refresh token/i;

// The sign-in library deletes the saved sign-in whenever renewing it fails with anything but a
// lost connection or a 500 to 530 answer. That signed people out for things that pass, such as
// "too many requests" (429), a paused project (540), or a hotel Wi-Fi page answering instead.
// So only Supabase saying the sign-in is over counts; anything else is passed on as "try again
// later" (503), and the person stays signed in. A renewal that hangs is given up after 12 seconds.
async function patientFetch(input, init = {}) {
  if (!/\/auth\/v1\/token\?.*grant_type=refresh_token/.test(String(input?.url || input)))
    return fetch(input, init);
  const stop = new AbortController(),
    timer = setTimeout(() => stop.abort(), 12000);
  try {
    const res = await fetch(input, { ...init, signal: stop.signal });
    const body = await res.text();
    const real = res.ok || SIGN_IN_OVER.test(body);
    return new Response(real ? body : "{}", { status: real ? res.status : 503, headers: res.headers });
  } finally {
    clearTimeout(timer);
  }
}

let starting = null;

// One sign-in library for the whole app, even when several things ask for it at once: two would
// each renew the sign-in on their own. If it can't load (offline), the next call tries again.
const sb = () =>
  (starting ||= startClient().catch((e) => {
    starting = null;
    throw e;
  }));

// Connects to Supabase, loading its library the first time it's needed.
async function startClient() {
  // supabase-js 2.117.3 (MIT), kept in the app so sign-in doesn't depend on another website.
  if (!window.supabase)
    await new Promise((ok, fail) => {
      const tag = Object.assign(document.createElement("script"), {
        src: "js/vendor/supabase.js",
        onload: ok,
        onerror: fail,
      });
      document.head.append(tag);
    });
  return window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: AUTH_KEY },
    global: { fetch: patientFetch },
  });
}

// Who was signed in last time, read from this device. Lets people open the app offline.
function savedUser() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY))?.user || null;
  } catch {
    return null;
  }
}

// Ask the browser not to clear this app's saved things when the device runs low on space.
// (Firefox would show a question, so it isn't asked there.)
export function keepSaved() {
  try {
    if (!/Firefox/.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {});
  } catch {
    /* older browser */
  }
}

// The saved sign-in, read from this device (works offline). When the sign-in is more than an
// hour old the library renews it; if that fails only because there's no internet, the saved
// sign-in still counts. A sign-in that is truly over (revoked, or the person was removed) is
// deleted by the library, so it can't be used. Renewing can take half a minute on a bad
// connection, so someone already signed in here waits only a moment: the app opens, and the
// renewal finishes behind it (onSignedOut hears about it if the sign-in turns out to be over).
export function currentUser() {
  const saved = authEnabled && !["signin", "newemail"].includes(linkArrival) ? savedUser() : null;
  return saved ? soon(checkUser(), navigator.onLine === false ? 300 : 2500, saved) : checkUser();
}

// Who is signed in now. If the connection fails, trust the person remembered on this device.
async function checkUser() {
  if (!authEnabled) return null;
  try {
    const c = await sb();
    const { data, error } = await c.auth.getSession();
    if (data.session) return data.session.user;
    return error ? savedUser() : null;
  } catch {
    return savedUser(); // offline and the sign-in library couldn't load
  }
}

// Told when the sign-in ends while the app is open (signed out on this device, or it couldn't
// be renewed because it was revoked), so the app can ask the person to sign in again.
export async function onSignedOut(fn) {
  if (!authEnabled) return;
  try {
    const c = await sb();
    c.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || (event === "INITIAL_SESSION" && !session && !savedUser())) fn();
    });
  } catch {
    /* offline */
  }
}

// Said when sign-in can't be reached: no signal, or Supabase is busy, down or paused. It must never
// sound like a wrong password, or people would change one that was right all along.
const NOT_ANSWERING =
  "The app can't reach sign-in just now. It's not your password, and everything you've saved is safe. Check your internet, then try again in a few minutes.";
const notAnswering = (error) =>
  error?.status >= 500 || /^Auth(RetryableFetch|Unknown)Error$/.test(error?.name || "");

// Turns a technical sign-in error into plain words and what to do next.
function friendly(error) {
  const m = String(error?.message || error || "");
  if (/error sending|sending .*email|smtp/i.test(m))
    return "We couldn't send the email just now. Please ask whoever set up the app to give you a new password for now, or try again later.";
  if (notAnswering(error)) return NOT_ANSWERING;
  if (/invalid login|invalid credentials/i.test(m))
    return "That email and password don't match. Check them and try again.";
  if (/email not confirmed/i.test(m))
    return "This account isn't confirmed yet. Ask whoever set up the app to confirm it in Supabase.";
  if (/signups? not allowed|not found|user not/i.test(m))
    return "That email isn't on the family list yet. Ask whoever set up the app to add it.";
  if (/should be different|same.password/i.test(m))
    return "That's the password you already have. Please choose a new one.";
  if (/password.*(short|least|weak|character)/i.test(m))
    return "Please use a longer password (at least 6 characters).";
  if (/session.*missing|not authenticated|jwt|refresh token/i.test(m))
    return "You've been signed out. Please sign in again, then try once more.";
  if (/reauthenticat/i.test(m))
    return "For safety, please sign out and sign in again, then change your password.";
  if (/expired|invalid|token|otp/i.test(m))
    return "That code didn't work or has expired. Check the newest email, or send a new one.";
  if (/rate|too many|seconds|security purposes/i.test(m))
    return "Too many tries just now. Please wait a minute and try again.";
  if (/fetch|network|load/i.test(m)) return "Couldn't connect. Check your internet and try again.";
  return m || "Something went wrong. Please try again.";
}

// Signs in with an email and password, and returns the person's account.
export async function signIn(email, password) {
  const c = await sb();
  const { data, error } = await c.auth.signInWithPassword({ email, password });
  if (error) throw new Error(friendly(error));
  return data.user;
}

// Is this the signed-in person's own app password? (For a forgotten journal passcode.) It's
// tried on a separate, throwaway sign-in kept only in memory, so a wrong password, or no
// signal, never touches the sign-in this device is using. Answers "ok", "wrong", "wait",
// "offline" or "busy".
export async function checkPassword(password) {
  try {
    const c = await sb();
    const { data } = await c.auth.getUser(); // fresh, in case their email was changed
    const email = (data?.user || (await currentUser()))?.email;
    if (!email) return "busy";
    const spare = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
        storageKey: `${AUTH_KEY}-check`,
      },
    });
    const { error } = await spare.auth.signInWithPassword({ email, password });
    if (!error) {
      spare.auth.signOut({ scope: "local" }).catch(() => {});
      return "ok";
    }
    if (error.status === 429) return "wait";
    if (/invalid login|invalid credentials/i.test(`${error.message} ${error.code || ""}`.replace(/_/g, " ")))
      return "wrong";
    return navigator.onLine === false || !error.status ? "offline" : "busy";
  } catch {
    return "offline";
  }
}

// Forgotten password: email a one-time sign-in link back to this app's address.
export async function emailSignInLink(email) {
  const c = await sb();
  const { error } = await c.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false, emailRedirectTo: location.origin + location.pathname },
  });
  if (error) throw new Error(friendly(error));
}

// The 6-digit code in the same email (for when the link opens in a different browser,
// such as Safari instead of the app on the Home Screen).
export async function verifyEmailCode(email, code) {
  const c = await sb();
  const { data, error } = await c.auth.verifyOtp({ email, token: code, type: "email" });
  if (error) throw new Error(friendly(error));
  return data.user;
}

// Saves a new password. Also notes on the account that the person has their own password,
// so a second phone or tablet doesn't ask them to replace the starter one again.
export async function changePassword(password) {
  const c = await sb();
  const { error } = await c.auth.updateUser({ password, data: { own_password: true, temp_password: false } });
  if (!error) return;
  // Choosing the password they already have is fine: it's their choice. Supabase refuses
  // "the same password", so just note that they have their own password and call it saved.
  if (
    /should be different|same.password/i.test(String(error.message || "")) ||
    error.code === "same_password"
  ) {
    const { error: e2 } = await c.auth.updateUser({ data: { own_password: true, temp_password: false } });
    if (!e2) return;
  }
  throw new Error(friendly(error));
}

// A new email for signing in. Supabase emails a confirmation link to the new address, and the change
// happens when it is tapped. "Secure email change" must be off in Supabase (docs/SETUP.md): when it's
// on, the old inbox has to agree too, which fails for someone who has lost that inbox.
export async function changeEmail(email) {
  const v = String(email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
    throw new Error("That doesn't look like an email address. Check it and try again.");
  const c = await sb();
  const { error } = await c.auth.updateUser(
    { email: v },
    { emailRedirectTo: location.origin + location.pathname },
  );
  if (error)
    throw new Error(
      /already|registered|exists/i.test(error.message || "")
        ? "That email is already used by another account."
        : friendly(error),
    );
}

// Has the new email been confirmed yet? Asks Supabase, because the link is often tapped in another
// browser. Answers the up-to-date person once it has, or null. Then every other phone, tablet or
// computer is signed out, in case someone else had got in through the old inbox.
export async function finishEmailChange(email) {
  try {
    const c = await sb();
    const { data, error } = await c.auth.getUser();
    if (error || data.user?.email !== email) return null;
    await signOutOtherDevices(); // if this fails, the whole step is tried again next time
    const { data: renewed } = await c.auth.refreshSession(); // so this device remembers the new email
    return renewed?.user || data.user;
  } catch {
    return null; // offline: it's checked again next time
  }
}

// Deletes the signed-in person's own account and everything saved to it. The password is checked
// inside Supabase, so nothing can be deleted without it. Throws a plain message if it can't.
const DELETE_SAYS = {
  wrong: "That isn't the password you sign in with. Nothing was deleted.",
  wait: "Too many tries just now. Please wait a minute and try again.",
  organizer: "This account looks after the family's app, so it can't be deleted here.",
  offline: "Couldn't connect, so nothing was deleted. Check your internet and try again.",
  busy: "That didn't work just now. Please try again in a minute.",
  signin: "You've been signed out. Please sign in again, then try once more.",
};

export async function deleteMyAccount(password) {
  const r = await familyAdmin("delete_me", { password });
  if (!r?.ok)
    throw new Error(
      DELETE_SAYS[r?.error] || "Deleting isn't ready yet. Please ask the person who gave you the app.",
    );
  try {
    localStorage.removeItem(AUTH_KEY); // the account is gone, so there's nothing to sign out of
  } catch {
    /* storage blocked */
  }
  return Boolean(r.everywhere); // will their other devices clear themselves too?
}

// Which of these accounts were deleted by their owners? Only a clear answer from Supabase counts:
// offline, signed out or any error answers an empty list, so nothing is ever cleared by mistake.
export async function deletedAccounts(ids) {
  const r = ids.length ? await familyAdmin("gone", { ids }) : null;
  return Array.isArray(r?.gone) ? ids.filter((id) => r.gone.includes(id)) : [];
}

// Their name on the account (the family list shows it too).
export async function setMyName(name) {
  if (!authEnabled) return;
  try {
    const c = await sb();
    await c.auth.updateUser({
      data: {
        name: String(name || "")
          .trim()
          .slice(0, 40),
      },
    });
  } catch {
    /* saved on the device anyway */
  }
}

// Asks Supabase whether this sign-in still stands. If the person signed out on all their devices, the
// library drops it here and onSignedOut hears; a lost connection changes nothing.
export async function checkSignedIn() {
  try {
    await (await sb()).auth.getUser();
  } catch {
    /* offline: asked again next time */
  }
}

// Signs out every other device; this one stays signed in. Throws a plain message if it couldn't, so
// nobody believes the others are signed out when they aren't.
export async function signOutOtherDevices() {
  let error;
  try {
    ({ error } = await (await sb()).auth.signOut({ scope: "others" }));
  } catch (e) {
    error = e;
  }
  if (error) throw new Error(`${friendly(error)} Your other devices are still signed in.`);
}

// Signs out of this device only. (Supabase's default would sign the person out of every
// phone and tablet they use.)
export async function signOut() {
  try {
    await soon(
      sb().then((c) => c.auth.signOut({ scope: "local" })),
      5000,
    );
  } catch {
    /* offline: clear below */
  }
  try {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem("bible-study:buddy-spot2"); // Buddy goes back to his usual places
  } catch {
    /* ignore */
  }
}

// The family organizer is the one account marked { "role": "organizer" } in Supabase's
// app_metadata (supabase/sql/organizer.sql). Only Supabase admins can set app_metadata, so nobody can
// make themselves the organizer from the app. The database checks the same mark before
// anyone can change the family's Bible settings.
export const isOrganizer = async () => (await familyRole()) === "organizer";

// "organizer"; "admin", shown as Coordinator (someone the organizer chose to help run the family, with a few of the same
// tools); or "" for everyone else. It only decides what the app shows: Supabase checks every request.
export async function familyRole() {
  if (!authEnabled) return "";
  try {
    const c = await sb();
    const { data: s } = await c.auth.getSession();
    if (!s.session) return "";
    const { data, error } = await c.auth.getUser(); // fresh from the server
    const role = (error ? s.session.user : data.user)?.app_metadata?.role;
    // Marked just now? Refresh the sign-in so the database sees the mark too.
    if (role === "organizer" && s.session.user?.app_metadata?.role !== "organizer")
      await c.auth.refreshSession().catch(() => {});
    return ["organizer", "admin"].includes(role) ? role : "";
  } catch {
    return "";
  }
}

// The family's shared Bible versions (table family_settings). Only the organizer's account can
// read the keys. Everyone else is told which versions there are (family_text), and their k and
// e say "family": the app then asks for the text through familyBible, and the key never leaves
// Supabase. Before the database has family_text, it falls back to the older way.
export async function getFamilyKey() {
  if (!authEnabled) return null;
  try {
    const c = await sb();
    const { data: info, error: infoErr } = await c.rpc("family_text");
    const { data, error } = await c.from("family_settings").select("*").eq("id", 1).maybeSingle();
    if (!error && data?.api_bible_key)
      return {
        k: data.api_bible_key,
        b: data.nasb_bible_id || "",
        l: data.nasb_label || "",
        x: Array.isArray(data.extra_bibles) ? data.extra_bibles : [],
        e: data.esv_key || "",
        u: data.updated_at || "",
      };
    if (infoErr || !info?.ready) return null;
    return {
      k: "family",
      b: info.nasb_bible_id || "",
      l: info.nasb_label || "",
      x: Array.isArray(info.extra_bibles) ? info.extra_bibles : [],
      e: info.esv ? "family" : "",
      u: info.updated_at || "",
    };
  } catch {
    return null;
  }
}

// Bible text for a family member, fetched by Supabase with the family's key.
// Answers { status, data }; status 0 means it couldn't connect.
export async function familyBible(source, path) {
  const r = await familyAdmin("bible", { source, path });
  if (typeof r?.status === "number") return r;
  return {
    status:
      r?.error === "offline"
        ? 0
        : r?.error === "signin" || r?.error === "not_allowed" || r?.error === "gate" || r?.error === "setup"
          ? 401
          : 500,
    data: null,
  };
}

// Someone new, with the family code: makes their account. Throws a plain message if it can't.
const JOIN_SAYS = {
  code_wrong: "That family code isn't right. Check it with the person who gave you the app.",
  code_wait:
    "Too many wrong codes just now. Please wait an hour, or ask the person who gave you the app for help.",
  code_full: "The family list is full. Please ask the person who gave you the app to make room.",
  code_off: "Joining with a code is turned off right now. Please ask the person who gave you the app.",
  joined: "That email already has an account. Go back and sign in, or tap Forgot your password?",
  email: "That doesn't look like an email address. Check it and try again.",
  password: "Please choose a different password, at least 6 letters or numbers.",
  offline: "Couldn't connect. Check your internet and try again.",
};

// Makes an account for someone new who has the family code.
export async function joinFamily({ code, name, email, password }) {
  const r = await familyAdmin("join", { code, name, email, password });
  if (!r?.ok)
    throw new Error(
      JOIN_SAYS[r?.error] || "Joining isn't ready yet. Please ask the person who gave you the app.",
    );
}

// Each person's own backup of their reading, notes and journal (table user_backups,
// readable and writable only by that person). Bible keys are never included.
export async function saveBackup(data) {
  if (!authEnabled) return false;
  const c = await sb();
  const { data: s } = await c.auth.getSession();
  const uid = s.session?.user?.id;
  if (!uid) return false;
  const { error } = await c
    .from("user_backups")
    .upsert({ user_id: uid, data, updated_at: new Date().toISOString() });
  return !error;
}

// The account's backup, or null when there isn't one yet. Throws when it couldn't be read, so
// nobody mistakes a bad connection for an empty account and saves over the real backup.
export async function loadBackup() {
  if (!authEnabled) return null;
  const c = await sb();
  const { data: s } = await c.auth.getSession();
  const uid = s.session?.user?.id;
  if (!uid) return null;
  const { data, error } = await c
    .from("user_backups")
    .select("data, updated_at")
    .eq("user_id", uid)
    .maybeSingle();
  if (error) throw error;
  return data || null;
}

// Saves the family's Bible key and versions. The database accepts this only from the organizer.
export async function setFamilyKey({ k, b = "", l = "", x = [], e = "" }) {
  if (k === "family" || e === "family")
    throw new Error("Open the app again while you're online, then try once more."); // a stand-in, not a real key
  const c = await sb();
  const row = {
    id: 1,
    api_bible_key: k,
    nasb_bible_id: b,
    nasb_label: l,
    updated_at: new Date().toISOString(),
  };
  let { error } = await c.from("family_settings").upsert({ ...row, extra_bibles: x, esv_key: e });
  let esv = !error;
  // Before the newer columns are added, share what the table can hold.
  if (error && /esv_key/i.test(error.message || ""))
    ({ error } = await c.from("family_settings").upsert({ ...row, extra_bibles: x }));
  if (error && /extra_bibles/i.test(error.message || ""))
    ({ error } = await c.from("family_settings").upsert(row));
  if (error)
    throw new Error(
      /relation|does not exist|schema cache/i.test(error.message)
        ? "The family key table isn't set up in Supabase yet."
        : friendly(error),
    );
  return { esv };
}

// The built-in Bible helper (Supabase Edge Function "study-partner"). The AI key stays
// in Supabase; the app only sends the chat and gets back an answer or a reason it can't.
export async function askHelper({ messages, ref, version, name, style, status, buddy, mood, day }) {
  if (!authEnabled) return { error: "signin" };
  try {
    const c = await sb();
    const { data: s } = await c.auth.getSession();
    if (!s.session) return { error: "signin" };
    const { data, error } = await c.functions.invoke("study-partner", {
      body: status ? { status: true } : { messages, ref, version, name, style, buddy, mood, day },
    });
    if (!error) return data || { error: "busy" };
    const res = error.context;
    if (res && typeof res.json === "function") {
      if (res.status === 404) return { error: "setup" };
      try {
        return await res.json();
      } catch {
        return { error: res.status === 401 ? "signin" : "busy" };
      }
    }
    return { error: /fetch|network|relay/i.test(`${error.name} ${error.message}`) ? "offline" : "setup" };
  } catch {
    return { error: "offline" };
  }
}

// The Edge Function "family-admin". Mostly the organizer's panel: list the family, add someone,
// give a new temporary password, remove someone, or set the family code. The function itself
// checks that the caller is the organizer. Everyone can use four of its actions: join (with the
// family code), gone, and bible and delete_me (once signed in).
export async function familyAdmin(action, data = {}) {
  if (!authEnabled) return { error: "signin" };
  try {
    const c = await sb();
    const { data: out, error } = await c.functions.invoke("family-admin", { body: { action, ...data } });
    if (!error) return out || { error: "busy" };
    const res = error.context;
    if (res && typeof res.json === "function") {
      if (res.status === 404) return { error: "setup", detail: "404 not found" };
      let body = null;
      try {
        body = await res.json();
      } catch {
        /* not JSON */
      }
      if (body?.error) return { ...body, detail: body.detail || `${res.status} ${body.error}` };
      // No "error" of ours: Supabase answered before the function ran (usually its sign-in
      // check, "Verify JWT", which doesn't work with the newer sign-in keys).
      const said = String(body?.message || body?.msg || "");
      if (res.status === 401 || /jwt/i.test(said))
        return { error: "gate", detail: `${res.status} ${said}`.trim() };
      return { error: "busy", detail: `${res.status} ${said}`.trim() };
    }
    return {
      error: /fetch|network|relay/i.test(`${error.name} ${error.message}`) ? "offline" : "setup",
      detail: String(error.message || ""),
    };
  } catch {
    return { error: "offline" };
  }
}

// Where the family stands this month with the Bible helper: { warn, pct, mine, per_person }.
export async function helperStatus() {
  const r = await askHelper({ status: true });
  return r && r.status ? r.status : null;
}

// Runs one request to a family table as the signed-in person. It answers { data, uid }, or { error }
// instead of throwing: "setup" when the table isn't in Supabase yet, "offline", "signin" or "busy".
async function tableCall(fn) {
  if (!authEnabled) return { error: "signin" };
  try {
    const c = await sb();
    const { data: s } = await c.auth.getSession();
    const uid = s.session?.user?.id;
    if (!uid) return { error: "signin" };
    const { data, error } = await fn(c, uid);
    if (!error) return { data, uid };
    const m = String(error.message || error.code || "");
    return {
      error: /relation|does not exist|schema cache|PGRST20[05]|42P01/i.test(m)
        ? "setup"
        : /fetch|network/i.test(m)
          ? "offline"
          : "busy",
    };
  } catch {
    return { error: "offline" };
  }
}

// The family's churches for Sermons (table family_churches): { list } or { error }.
export async function churchList() {
  const { data, error } = await tableCall((c) =>
    c.from("family_churches").select("list").eq("id", 1).maybeSingle(),
  );
  return error ? { error } : { list: Array.isArray(data?.list) ? data.list : [] };
}

// Saves that list. The database accepts this only from the organizer.
export const saveChurchList = (list) =>
  tableCall((c) => c.from("family_churches").upsert({ id: 1, list, updated_at: new Date().toISOString() }));

// Family duels in Bible Spin (tables duel_players and duels). Only people who choose to play
// are listed, with just their first name; a duel's two players are the only ones who can see
// it, and each can only fill in their own score.
export const duels = {
  // Everyone who has joined (their first names), plus whether I have.
  players: () => tableCall((c) => c.from("duel_players").select("user_id, name").order("name")),
  join: (name) =>
    tableCall((c, uid) =>
      c
        .from("duel_players")
        .upsert({ user_id: uid, name: String(name).slice(0, 40), updated_at: new Date().toISOString() }),
    ),
  leave: () => tableCall((c, uid) => c.from("duel_players").delete().eq("user_id", uid)),
  // My duels (the database only returns the ones I'm in), newest first.
  list: () =>
    tableCall((c) => c.from("duels").select("*").order("created_at", { ascending: false }).limit(30)),
  create: (row) =>
    tableCall((c, uid) =>
      c
        .from("duels")
        .insert({ ...row, from_id: uid })
        .select()
        .single(),
    ),
  // My own score only: the database refuses a change to the other player's.
  score: (duel, uid, score, marks) =>
    tableCall((c) =>
      c
        .from("duels")
        .update(
          duel.from_id === uid
            ? {
                from_score: score,
                from_marks: marks,
                ...(duel.to_score != null ? { finished_at: new Date().toISOString() } : {}),
              }
            : {
                to_score: score,
                to_marks: marks,
                ...(duel.from_score != null ? { finished_at: new Date().toISOString() } : {}),
              },
        )
        .eq("id", duel.id),
    ),
  remove: (id) => tableCall((c) => c.from("duels").delete().eq("id", id)),
};

// The family game in Bible Spin, joined with a code (supabase/sql/family-games.sql). Every call
// answers with the game as it stands, or { error }: "code" (no open game has it), "wait" (too many
// wrong codes), "gone" (not in that game), or one of tableCall's words.
async function gameCall(name, details = {}) {
  const r = await tableCall((c) => c.rpc(name, details));
  return r.error ? { error: r.error } : (r.data ?? { error: "busy" });
}
export const familyGames = {
  create: (name, questions) => gameCall("game_new", { my_name: name, questions }),
  join: (code, name) => gameCall("game_join", { typed: code, my_name: name }),
  state: (id) => gameCall("game_state", { game: id }),
  list: () => gameCall("game_list"),
  begin: (id) => gameCall("game_begin", { game: id }),
  answer: (id, marks, score) => gameCall("game_answer", { game: id, my_marks: marks, my_score: score }),
  end: (id) => gameCall("game_end", { game: id }),
};

// Alerts about games (js/core/alerts.js): the database keeps which devices want them, and the
// game-alerts function sends them.
export const alertDevices = {
  add: (device) => gameCall("alerts_on", device),
  remove: (endpoint) => gameCall("alerts_off", { device: endpoint }), // null: all of this person's devices
};
export async function gameAlerts(body) {
  try {
    const { data, error } = await (await sb()).functions.invoke("game-alerts", { body });
    return error ? null : data;
  } catch {
    return null; // offline, or not set up
  }
}
