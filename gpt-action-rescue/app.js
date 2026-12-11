// Contact form: builds a mailto link to vuolo+gptrescue@mail.grokbot.com (plus address of the bot inbox).
// No form service, so nothing new to sign up for or activate.
(function () {
  var INBOX = "vuolo+gptrescue@mail.grokbot.com";
  var SUBJECT = "GPT action rebuild inquiry";
  var form = document.getElementById("contact-form");
  var msg = document.getElementById("form-msg");
  if (!form || !msg) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = Object.fromEntries(new FormData(form).entries());
    if (String(data._honey || "").trim()) return;
    var email = String(data.email || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      msg.className = "form-msg is-err";
      msg.textContent = "Enter your email so I can get back to you.";
      return;
    }
    var body = "Reply to: " + email
      + "\nName or business: " + String(data.name || "").trim()
      + "\nInterested in: " + String(data.plan || "").trim()
      + "\n\nWhat the action did:\n" + String(data.note || "").trim() + "\n";
    var href = "mailto:" + INBOX + "?subject=" + encodeURIComponent(SUBJECT) + "&body=" + encodeURIComponent(body);
    msg.className = "form-msg is-ok";
    msg.replaceChildren(
      document.createTextNode("Opening your mail app. If nothing opens, email "),
      Object.assign(document.createElement("a"), { href: href, textContent: INBOX }),
      document.createTextNode(" directly.")
    );
    window.location.href = href;
  });
})();
