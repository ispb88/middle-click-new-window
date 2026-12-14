# Middle Click New Window

Chrome extension for app windows (`chrome --app=…`, or any window that isn't a normal browser window): links open in a
**new window** instead of a tab in some other Chrome window. On a tiling window manager this keeps the link on your
current workspace instead of jumping to wherever your last Chrome window is.

- A plain left click on a link to another site opens a new window. Links within the app work as normal.
- A plain middle-click on any link opens a new window (like Shift+click).
- If the app opens a link with its own code, the new tab is moved into a window of its own afterwards.
- With Ctrl, Shift, Alt or Meta held, clicks behave as normal.
- Normal browser windows are not changed.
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

On load, a content script asks the service worker whether its window is an app window. If so, it listens for `click` and
`auxclick` in the capture phase, cancels the default action on matching links and sends the URL to the service worker,
which opens it with `chrome.windows.create`. `webNavigation` is only used for the backup that moves app-opened tabs into their own window.

## License

MIT
