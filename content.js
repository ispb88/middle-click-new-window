// Only in app windows (chrome --app=…, and any other non-normal window):
// - a plain left click on a link to another site → new window
// - a plain middle-click on any link → new window
// so Chrome never puts it in a tab of some other (possibly far-away) window.
// Normal browser windows keep Chrome's usual behaviour.
let inAppWindow = false;
chrome.runtime.sendMessage({ q: "isAppWindow" }).then((r) => { inAppWindow = r === true; }).catch(() => {});

function topOrigin() {
  const anc = location.ancestorOrigins;
  return anc && anc.length ? anc[anc.length - 1] : location.origin;
}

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
  if (!inAppWindow || e.button !== 1 || !plain(e)) return;
  const a = linkFrom(e);
  if (a) open(e, a);
}, true);

addEventListener("click", (e) => {
  if (!inAppWindow || e.button !== 0 || !plain(e)) return;
  const a = linkFrom(e);
  if (a && new URL(a.href).origin !== topOrigin()) open(e, a);
}, true);
