# Middle Click New Window

Chrome extension: middle-clicking a link opens it in a **new window** (like Shift+click) instead of a new tab.

- In **Missive** (`mail.missiveapp.com`) and **Todoist** (`app.todoist.com`), a plain left click on a link to another site
  also opens a new window. On a tiling window manager this keeps the link on your current workspace instead of jumping to
  wherever your last Chrome window is. If one of those apps opens a link with its own code, the new tab is moved into a
  window of its own afterwards. Edit `APP_ORIGINS` in `content.js` and `APP_HOSTS` in `background.js` to change the list.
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

### System-wide on Linux (no Developer mode)

`./install-system.sh` packs it with `key.pem` (made on first run; keep it, or the extension ID changes) and installs
the `.crx` plus `/usr/share/google-chrome/extensions/<id>.json`. Bump `version` in `manifest.json` and run it again after changes.

Restart Chrome and enable the extension when it asks. To remove it, delete both files and restart Chrome.

## How it works

A content script listens for `auxclick` (button 1) in the capture phase. On a link, it cancels the default action and sends the URL to the
service worker, which opens it with `chrome.windows.create`. In Missive and Todoist it also handles plain clicks on outside links. `webNavigation` and access to those two sites are only
used for the backup that moves app-opened tabs into their own window.

## License

MIT
