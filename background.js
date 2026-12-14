const APP_HOSTS = ["mail.missiveapp.com", "app.todoist.com"];

chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && typeof msg.url === "string") {
    chrome.windows.create({ url: msg.url, incognito: sender.tab?.incognito ?? false });
  }
});

// Backup for links the apps open with their own code (window.open): if the new tab
// landed in a window with other tabs, move it into a window of its own.
chrome.webNavigation.onCreatedNavigationTarget.addListener(async (d) => {
  try {
    const src = await chrome.tabs.get(d.sourceTabId);
    if (!src.url || !APP_HOSTS.includes(new URL(src.url).hostname)) return;
    const tab = await chrome.tabs.get(d.tabId);
    const siblings = await chrome.tabs.query({ windowId: tab.windowId });
    if (siblings.length > 1) await chrome.windows.create({ tabId: tab.id });
  } catch {}
});
