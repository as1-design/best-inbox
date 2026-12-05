# Brief: Best Inbox

*Updated 28 Nov 2026: ideas adapted from Karakeep (a self-hosted bookmark app) added. They are marked **(new)**. Only the ideas were taken, not any code (Karakeep's licence is AGPL-3.0).*

## What it is
Best Inbox is a personal PWA for Hannah (GitHub: as1-design). It gives her one inbox for everything she would otherwise jot down in different places: to-dos, ideas, links, notes and photos. From the inbox, each item is sorted, given a place and tied to a goal. It uses no AI. Sorting relies on simple rules that Hannah controls, and she always confirms the result.

## Users and devices
- Hannah only, on an Android phone (capture) and a Mac (sorting and review).
- Must work offline. Data is saved locally first and synced on top.
- Interface in British English, `lang="en-GB"`.

## Capture
- Installable PWA. Opening it goes straight to a text box with the keyboard up, and one tap saves.
- Web Share Target, so text, links and photos can be shared from any Android app. Photos need a POST share target handled by the service worker.
- Optional quick codes: `?` = idea, `=` = note, a URL = link/resource, anything else = to-do.
- Only the text is needed at capture. Everything else is added when sorting.
- **(new) Link titles filled in for free.** When a link is shared, keep the title the sending app passes along (the share target's `title` field) as the item's title, so the inbox shows "How to teach mediation" and not a bare URL. For YouTube links, try YouTube's oEmbed address to get the video title. First check during the build that it allows requests from a browser page; if it doesn't, leave this out. Other websites are not fetched, because most of them block it.

## Structure
- **Areas:** ongoing parts of life, with no end point.
- **Goals:** have an end point and a one-line "why". A goal can span several areas.
- **Projects:** each belongs to one area, serves one goal and shows its next action. Projects with no next action are flagged.
- **Items:** have one home (a project, or directly an area or goal) and can link to extra goals or projects without being duplicated.
- Item fields: text, type (to-do / idea / link / note / photo), home, extra links, status, size (S/M/L, optional), due date (optional), "look again on" date (optional), **(new) title** (optional, for links), **(new) quote** (optional, for links and notes), **(new) caption** (optional, for photos), created and updated timestamps.
- Statuses: inbox, now, next, later, not now, done, archived.
- **(new) Quote:** the sentence or passage that made a link or note worth keeping, pasted in when sorting. Shown under the link in the Library, in a quieter style.
- **(new) Caption:** a few words on what a photo shows ("whiteboard plan for B2 unit 4"), added when sorting, so photos can be found by search. Reading text inside photos automatically is left out: it needs a large extra library or a server.

## Sorting (no AI)
- Hannah keeps a keyword-rules list (e.g. "B2" → Teaching › B2 reading programmes). Matching rules show a suggestion chip that she accepts with one tap. Nothing is filed automatically.
- **(new) Rules can suggest more than a home.** Each rule can also suggest a type, a size and extra links, for example "worksheet" → Teaching, to-do, size M. Every part is optional. One tap accepts the whole suggestion; tapping a part of the chip leaves that part out. Still nothing is filed without her tap.

## Views
1. **Inbox:** unsorted items and their count.
2. **Now / Next / Later:** no limit on Now. Its header is colour-graded green → amber → red by total S/M/L load (S=1, M=2, L=3; thresholds in settings). Colour never carries meaning alone, so a text label accompanies it.
3. **Goals:** each goal with its "why", its projects and its progress.
4. **Areas:** the same items, grouped by area.
5. **Idea garden:** ideas waiting to grow. "Turn into project" is one tap.
6. **Not now:** things deliberately set aside. These don't count towards load.
7. **Library:** links, notes and photos, with search.
8. **Done log:** what was finished, learnt and made, by date.

**(new) Search:** one search box (in the Library, and reachable from every view) that looks through the text, title, quote and photo caption of every item, plus the names of its home and extra links. Searching "B2" therefore also finds items filed under B2 reading programmes. It runs on the device, works offline and needs no extra service. Filters for type and status sit beside it.

Gentle nudges: when the inbox has more than about 10 items, for items untouched for 3 weeks, and items return to the inbox on their "look again on" date. There are no notifications.

## Data and sync
- Local storage: IndexedDB (photos) and a versioned key `best-inbox.v1`, wrapped in try/catch, with a data version for migrations.
- Text sync: a private GitHub gist with a token that has only the `gist` scope, the same pattern as The Chronicle (the app finds its gist by filename, and the token never goes into exports). **Merge per item by `updatedAt`**, not whole-record last-write-wins, so captures on both devices survive. Deletions are kept as tombstones.
- Photos: compressed on the phone, uploaded to a "Best Inbox" folder in Hannah's Google Drive (`drive.file` scope), with a small WebP thumbnail kept in the record. Photos taken offline are queued and uploaded when back online. Show a "Reconnect Drive" button when the sign-in lapses.
- Export as JSON and Markdown. Back up and Restore buttons. The new title, quote and caption fields are included in both exports.

## Later (not in version 1)
- **(new) One-off import** to move old jottings into the inbox: Google Keep (from a Google Takeout download) and browser bookmarks (the standard bookmarks HTML file that Chrome and Safari export). Everything imported lands in the inbox, with status "inbox", for sorting as usual.

## Starting content (editable in the app, kept in the content section)
- **Areas:** Teaching, Head of department, Class of Coffee, Creative, Tools & apps, German, Home & life.
- **Projects:** B2 reading programmes, Class of Coffee videos, Class of Coffee website, Classroom game generators, Claude workflow and handbook, The Chronicle.
- **Draft goals:** Grow Class of Coffee, More engaging lessons, Progress in German, Make time for creative work (Hannah will correct these).

## Files and conventions
- Own repository `best-inbox`: `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`. Hannah uploads files through the GitHub website, so list exactly which files to upload.
- Change the `sw.js` cache name on every upload (readable version, e.g. `best-inbox-v1.0.0`).
- Emoji favicon 📥. It's a personal app, so no Class of Coffee branding or footer.
- Code in three labelled parts: content and settings, state and logic, display (`render…()` functions plus one delegated listener using `data-act`). Styling through CSS custom properties.
- Header comment: name, purpose, version and date, how to edit the content.
- Accessibility: viewport tag, zoom never blocked, real buttons, tap targets ≥ 40 px, inputs 16 px, controls that wrap, reduced motion respected.
- Security: all typed, shared, synced or imported text (including titles, quotes and captions) shown with `textContent` or `esc()`, never raw `innerHTML`. No Google Fonts or other outside requests except api.github.com, the Google Drive and sign-in hosts, and **(new)** YouTube's oEmbed address if it passes the check above.
- Nothing moves after a tap. Entrance animations play only on new screens.

## Working rules
- Propose a plan and wait for Hannah's go-ahead before generating files.
- Propose 2–3 visual directions for approval before building. Her taste is warm, bold and screen-native, and it should feel alive rather than like a productivity tool.
- Before hand-over, check the layout at small and large phone, phone landscape, tablet, laptop and large-screen sizes and fix any problems. Then test sync between two simulated devices, export/import, an empty state and a full one, and feed `"><img src=x onerror=alert(1)>` into every input (including the new title, quote, caption and search fields, and a shared link whose title contains it).
- Deliver as files. Don't publish anywhere.

## Open decisions (ask Hannah first)
1. Sign-ins: a gist for text plus Drive for photos (recommended; text sync never lapses), or everything in Drive (one sign-in, but it reconnects roughly every hour).
2. Which earlier app's Google Drive photo set-up and Google Cloud project to reuse (she calls it "the weekend app").
