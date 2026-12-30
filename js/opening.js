// If the opening screen gets stuck, says so and offers a way forward. Older phones that can't run the
// app still have to read this file, so it is a plain script with only old, simple JavaScript.
(function () {
  var page = document.documentElement;
  var waited = 0; // seconds on the opening screen
  var limit = 30; // a slow connection may need most of this
  var box = null;

  // Still opening: the app hasn't started, and the sign-in page isn't up either.
  function opening() {
    var gate = document.getElementById("gate");
    return page.classList.contains("auth-wait") && (!gate || gate.hidden);
  }

  // Shown under "Opening your Bible…", and taken away if the app opens after all.
  function sayStuck() {
    box = document.createElement("div");
    box.id = "stuck";
    box.setAttribute("role", "alert");
    box.innerHTML =
      "<p><strong>This is taking longer than it should.</strong></p>" +
      "<p>Check your internet, then try again.</p>" +
      "<p>On an older iPhone or iPad, first open Settings, General, Software Update, and install what it offers.</p>" +
      '<button type="button">Try again</button>';
    box.querySelector("button").onclick = function () {
      location.reload();
    };
    page.appendChild(box);
  }

  // A file that couldn't be read or fetched won't fix itself, so the message comes sooner.
  window.addEventListener(
    "error",
    function (e) {
      if (e.message || (e.target && e.target.type === "module")) limit = Math.min(limit, waited + 4);
    },
    true,
  );

  var timer = setInterval(function () {
    waited += 1;
    if (!opening()) {
      clearInterval(timer);
      if (box) page.removeChild(box);
    } else if (!box && waited >= limit) sayStuck();
  }, 1000);
})();
