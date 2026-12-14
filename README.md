# Middle Click New Window

Chrome extension: middle-clicking a link opens it in a **new window** (like Shift+click) instead of a new tab.

- Only a plain middle-click is changed. With Ctrl, Shift, Alt or Meta held, it behaves as normal.
- Ctrl+click and `target=_blank` links still open tabs.
- Doesn't work on `chrome://` pages, the Chrome Web Store, the bookmarks bar or the tab strip, because extensions can't run there.
- Incognito tabs open incognito windows (if the extension is allowed in incognito).

## Install

1. Clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the cloned folder.
4. Reload any tabs that were already open.

To uninstall, remove it in `chrome://extensions`.

## How it works

A content script listens for `auxclick` (button 1) in the capture phase. On a link, it cancels the default action and sends the URL to the
service worker, which opens it with `chrome.windows.create`. It needs no permissions.

## License

MIT
