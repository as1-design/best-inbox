# Best Inbox

One inbox for everything you would otherwise jot down in different places: to-dos, ideas, links, notes and photos. Catch things on the phone, then sort them on the Mac into areas, goals and projects. There is no AI: your own keyword rules suggest where things go, and nothing is filed until you tap.

- **Jot:** opens straight to a text box. Tap **To-do**, **Idea** or **Info** under it (To-do is chosen unless you tap another), and any of your own tags; **＋ New tag** makes a new one. A web address becomes a link by itself. Photos too.
- **Share from any Android app:** once the app is installed, it appears in the share menu for text, links and photos.
- **Inbox:** green suggestions from your rules file a thing in one tap; Sort… lets you choose its home, status, size, dates, quote and extra links.
- **Now · Next · Later:** the header turns from green to amber to red as the Now load grows (S = 1, M = 2, L = 3), with the level written out.
- **Goals and Areas:** each goal with its why and progress; each project with its next action, or a flag when it has none.
- **Idea garden, Not now, Library, Done log and Search.**
- **Nudges, no notifications:** a full inbox, things untouched for three weeks, and "look again on" dates that bring things back to the inbox.

It works offline and installs on your phone.

| App | Summary | Link |
|---|---|---|
| Best Inbox | One inbox for to-dos, ideas, links, notes and photos, sorted by your own rules into areas, goals and projects | [Open](https://as1-design.github.io/best-inbox/) |

## Files

`index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`.

After any change, raise `CACHE` in `sw.js` (currently `best-inbox-v0.2.0`), or phones keep the old version.

## Tags

To-do, Idea and Info decide where a thing goes (Now · Next · Later, the Idea garden, the Library). Your own tags are extra labels on top: they show on the cards, can be searched (with a Tag filter in Search), can be suggested by a rule, and are renamed or deleted in Settings › Your tags.

## Sync

Settings › Sync phone and Mac. Make a classic GitHub token with only the **gist** scope and paste it on each device. Text goes to the private gist "Best Inbox — private"; full-size photos go to private gists "Best Inbox — photos 1, 2…" (200 photos each). Each item is merged separately, so the most recent change to each one wins and captures from both devices survive. The token is never put in backups.

## Editing the starting content

The starting areas, goals, projects and rules are in `CONTENT` at the top of the script in `index.html`. They are used the first time the app opens; after that, change them inside the app. Never change an existing id.
