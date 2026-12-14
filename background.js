chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && typeof msg.url === "string") {
    chrome.windows.create({ url: msg.url, incognito: sender.tab?.incognito ?? false });
  }
});
