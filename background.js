async function isAppWindow(windowId) {
  const w = await chrome.windows.get(windowId);
  return w.type !== "normal";   // --app windows report as "app" or "popup"
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg?.q === "isAppWindow") {
    if (!sender.tab) { reply(false); return; }
    isAppWindow(sender.tab.windowId).then(reply, () => reply(false));
    return true;
  }
  if (typeof msg?.url === "string") {
    chrome.windows.create({ url: msg.url, incognito: sender.tab?.incognito ?? false });
  }
});

// Backup for links an app window opens with its own code (window.open): if the new tab
// landed in a window with other tabs, move it into a window of its own.
chrome.webNavigation.onCreatedNavigationTarget.addListener(async (d) => {
  try {
    const src = await chrome.tabs.get(d.sourceTabId);
    if (!(await isAppWindow(src.windowId))) return;
    const tab = await chrome.tabs.get(d.tabId);
    const siblings = await chrome.tabs.query({ windowId: tab.windowId });
    if (siblings.length > 1) await chrome.windows.create({ tabId: tab.id });
  } catch {}
});
