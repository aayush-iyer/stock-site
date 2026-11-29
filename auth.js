// ===== Accounts: who's logged in (runs on every page) =====
// Shows "Log in", or your name + "Log out", in the nav bar, and your name on the home page.
// Other scripts can listen for the "authchange" event to know when someone logs in or out.

let currentUser = null;

// The name chosen at sign-up (or the start of the email address as a fallback)
function displayNameOf(user) {
  if (!user) return "";
  const name = user.user_metadata && user.user_metadata.display_name;
  return name || (user.email ? user.email.split("@")[0] : "");
}

function renderAccountNav(user) {
  const nav = document.querySelector(".nav");
  if (!nav) return;

  let box = nav.querySelector(".account-nav");
  if (!box) {
    box = document.createElement("div");
    box.className = "account-nav";
    nav.insertBefore(box, nav.querySelector(".theme-toggle"));
  }

  if (user) {
    box.innerHTML = `<a href="account.html" class="account-name" title="Account settings"></a><button type="button" class="nav-link logout-btn">Log out</button>`;    box.querySelector(".account-name").textContent = displayNameOf(user);   // textContent = safe
    box.querySelector(".logout-btn").addEventListener("click", async () => {
     if (typeof flushSync === "function") await flushSync();   // save anything not yet saved
      await sb.auth.signOut();
      window.location.href = "index.html";
    });
  } else {
    box.innerHTML = `<a href="login.html" class="nav-link login-link">Log in</a>`;
  }
}

// Home page: "Hello, <your name>" (or "Hello, there" when logged out)
function renderGreeting(user) {
  const greeting = document.querySelector(".home-greet .greeting");
  if (greeting) greeting.textContent = user ? displayNameOf(user) : "there";
}

// Runs once when the page opens, and again whenever someone logs in or out
sb.auth.onAuthStateChange((event, session) => {
  currentUser = session ? session.user : null;
  renderAccountNav(currentUser);
  renderGreeting(currentUser);
  window.dispatchEvent(new CustomEvent("authchange", { detail: { user: currentUser, event } }));
});