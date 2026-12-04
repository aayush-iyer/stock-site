// ===== Account page: "Show me on the monthly leaderboard" switch =====
// Off by default. Saved on your own profile row (lb_opt_in); only display name and score figures are ever public.

const lbToggle = document.querySelector("#lb-opt-in");
const lbMessage = document.querySelector("#lb-message");
let lbUserId = null;

function lbShow(text, type) {
  lbMessage.textContent = text;
  lbMessage.className = `auth-message ${type || ""}`;
}

// Load your current choice when you're logged in
async function loadLeaderboardChoice(user) {
  if (!user || user.id === lbUserId) return;
  lbUserId = user.id;
  lbToggle.disabled = true;
  const { data, error } = await sb.from("profiles").select("lb_opt_in").eq("id", user.id).maybeSingle();
  lbToggle.disabled = false;
  if (error) return lbShow("Couldn't load your leaderboard setting. Please refresh the page.", "error");
  lbToggle.checked = Boolean(data && data.lb_opt_in);
}

lbToggle.addEventListener("change", async () => {
  if (!lbUserId) return;
  const wanted = lbToggle.checked;
  lbToggle.disabled = true;
  const { error } = await sb.from("profiles").update({ lb_opt_in: wanted }).eq("id", lbUserId);
  lbToggle.disabled = false;
  if (error) {
    lbToggle.checked = !wanted;   // put it back
    return lbShow("Couldn't save that. Please try again.", "error");
  }
  const hasName = typeof currentUser !== "undefined" && currentUser && currentUser.user_metadata && currentUser.user_metadata.display_name;
  lbShow(wanted
    ? (hasName ? "You're on the leaderboard once you qualify. Visit your Portfolio to update your score." : "Saved. Add a display name above so you can appear on the leaderboard.")
    : "You're no longer shown on the leaderboard.", "ok");
});

window.addEventListener("authchange", (event) => {
  if (event.detail.user) loadLeaderboardChoice(event.detail.user);
  else lbUserId = null;
});
sb.auth.getSession().then(({ data }) => loadLeaderboardChoice(data.session ? data.session.user : null));