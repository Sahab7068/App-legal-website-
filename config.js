// Edit only these two lines.
const DEVELOPER_NAME = "Sahab7068";
const SUPPORT_EMAIL = "";

document.querySelectorAll("[data-dev]").forEach(function (el) {
  el.textContent = DEVELOPER_NAME;
});

if (SUPPORT_EMAIL) {
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    const link = document.createElement("a");
    link.href = "mailto:" + SUPPORT_EMAIL + "?subject=REEL%20METER";
    link.textContent = SUPPORT_EMAIL;
    el.replaceChildren("Email: ", link);
  });
}
