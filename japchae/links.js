/*
  Link config for the Japchae Gaming page.

  FACEBOOK URL — paste the full page URL between the quotes below.
  Leave it empty ("") to keep the Facebook button hidden.
  The button appears automatically once a URL is set.
*/
window.JAPCHAE_FACEBOOK_URL = "";

(function () {
  var url = (window.JAPCHAE_FACEBOOK_URL || "").trim();
  var item = document.getElementById("link-facebook-item");
  var link = document.getElementById("link-facebook");
  if (!item || !link) return;

  if (!url) {
    item.hidden = true;
    link.removeAttribute("href");
    return;
  }

  link.href = url;
  item.hidden = false;
})();
