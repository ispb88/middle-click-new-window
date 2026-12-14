// Plain middle-click on a link → ask the background to open it in a new window.
addEventListener("auxclick", (e) => {
  if (e.button !== 1 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
  const a = e.composedPath().find((n) => n instanceof Element && n.matches("a[href], area[href]"));
  if (!a || !/^(https?|file|ftp):/.test(a.href)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  chrome.runtime.sendMessage({ url: a.href });
}, true);
