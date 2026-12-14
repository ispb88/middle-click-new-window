// Plain middle-click on a link → new window (like Shift+click).
// In the apps listed below, a plain left click on a link to another site also → new window,
// so Chrome never puts it in a tab of some other (possibly far-away) window.
const APP_ORIGINS = ["https://mail.missiveapp.com", "https://app.todoist.com"];

function topOrigin() {
  const anc = location.ancestorOrigins;
  return anc && anc.length ? anc[anc.length - 1] : location.origin;
}
const inApp = APP_ORIGINS.includes(topOrigin());

function linkFrom(e) {
  const a = e.composedPath().find((n) => n instanceof Element && n.matches("a[href], area[href]"));
  if (!a || a.hasAttribute("download") || !/^(https?|file|ftp):/.test(a.href)) return null;
  return a;
}

function open(e, a) {
  e.preventDefault();
  e.stopImmediatePropagation();
  chrome.runtime.sendMessage({ url: a.href });
}

const plain = (e) => !(e.ctrlKey || e.shiftKey || e.altKey || e.metaKey);

addEventListener("auxclick", (e) => {
  if (e.button !== 1 || !plain(e)) return;
  const a = linkFrom(e);
  if (a) open(e, a);
}, true);

if (inApp) {
  addEventListener("click", (e) => {
    if (e.button !== 0 || !plain(e)) return;
    const a = linkFrom(e);
    if (a && new URL(a.href).origin !== topOrigin()) open(e, a);
  }, true);
}
