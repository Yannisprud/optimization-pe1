# Fotograph — Features and User Stories

## Purpose

This document describes the Fotograph app as it currently works and provides user stories and acceptance criteria for the front-end testing experiment. The criteria below are based on the implemented app; any known limitations are listed separately rather than presented as finished behavior.

## App overview

Fotograph is a browser-based photo library. The Home page gives a short introduction and a carousel preview of up to three randomly selected photos. The Library page contains the complete collection, where a user can add, search, filter, sort, inspect, and remove photos. The collection is saved in the current browser using `localStorage`.

## Users

- **Visitor:** views the Home page and browses the preview.
- **Library user:** manages the photos stored in their browser.

## Current feature list

| ID | Feature | Current behavior | Useful test layers |
|---|---|---|---|
| F-01 | Home and Library navigation | Header links navigate between `/` and `/library`. | Component, E2E |
| F-02 | Home introduction | Shows the Photo library heading, a short description, a featured river photo, and camera/lens information. | Component, E2E |
| F-03 | Home carousel preview | Selects up to three random photos from the library when Home renders. The preview has previous/next controls, wraps at either end, and shows the current filename. | Unit, component, E2E |
| F-04 | Full photo grid | Library displays all photos as cards and shows the collection count. | Component, E2E |
| F-05 | Add multiple photos | User can select multiple files. JPEG, PNG, and WebP files up to 10 MB are read and added. | Unit, component, E2E |
| F-06 | Upload rejection feedback | Files with unsupported MIME types or sizes over 10 MB are rejected, with filenames and reasons shown in an alert. | Unit, component, E2E |
| F-07 | Persistent collection | Bundled and uploaded photos are stored in `localStorage`, so they remain after moving between Home and Library and after a reload, subject to browser storage availability. | Unit, component, E2E |
| F-08 | Search by filename | Search filters filenames case-insensitively and ignores whitespace at the start and end of the query. | Unit, component, E2E |
| F-09 | Filter by image type | Filter offers All types, JPEG, PNG, and WebP. Search and filter can be combined. | Unit, component, E2E |
| F-10 | Sort photos | Collection can be sorted newest first, oldest first, by name A–Z, and by name Z–A. Sorting applies to the visible results. | Unit, component, E2E |
| F-11 | Photo details | Selecting a card opens a larger image and filename in a dialog. Close button, Escape, and clicking the backdrop close it. | Component, E2E |
| F-12 | Remove photos | User can remove a photo by its card control. Count and visible results update. Removing the selected photo closes its dialog. | Unit, component, E2E |
| F-13 | Empty and no-results states | An empty collection prompts the user to add photos. A non-empty collection with no matches shows a separate message and a clear search/filter action. | Component, E2E |
| F-14 | Lazy loading | Carousel and Library content are loaded lazily and have loading messages. | Component, E2E |

## User stories and acceptance criteria

### US-01 — Move between Home and Library

**As a** visitor, **I want** to navigate between Home and Library, **so that** I can preview the collection or manage it.

- The header contains working Home and Library links.
- Selecting Library opens `/library` and shows the complete photo collection and its controls.
- Selecting Home returns to `/` and shows the preview.
- Photos added or removed in the Library are reflected when Home is opened.

### US-02 — Preview a few photos

**As a** visitor, **I want** to see a small sample of the library on Home, **so that** I can preview it without opening the full collection.

- Home shows no more than three photos selected from the stored collection.
- When the collection is empty, the carousel is not shown.
- Selecting **Next photo** advances the preview; selecting it on the last preview photo returns to the first.
- Selecting **Previous photo** moves back; selecting it on the first preview photo returns to the last.
- The filename shown with the preview matches the current image.

### US-03 — View all photos

**As a** library user, **I want** to see every photo in my collection, **so that** I can manage them in one place.

- The Library shows one card for every stored photo.
- The displayed total matches the number of photos in the collection, regardless of search or filter results.
- Each card shows a preview, filename, a view action, and a remove action.

### US-04 — Add photos

**As a** library user, **I want** to add image files, **so that** I can keep them in my browser-based collection.

- The file picker permits multiple selections and advertises JPEG, PNG, and WebP.
- A valid selected file appears as a card with its filename and image preview.
- The total count increases by the number of accepted files.
- The file input is cleared after processing so the same file can be selected again later.
- Successfully read photos remain after navigating away, returning, or reloading the page.

### US-05 — Reject invalid uploads with a reason

**As a** library user, **I want** to know why an upload was rejected, **so that** I can choose a supported file.

- A file whose MIME type is not JPEG, PNG, or WebP is rejected.
- A file larger than 10 MB is rejected.
- The alert identifies each rejected filename and its reason.
- A rejected file does not appear in the collection and does not increase the count.

### US-06 — Find photos by filename

**As a** library user, **I want** to search by filename, **so that** I can find a photo in a larger collection.

- Typing a query shows filenames containing that query, without case sensitivity.
- Leading and trailing query whitespace does not affect matching.
- A query with no matches shows **No photos match your search**.
- Clearing the query restores the photos allowed by the current type filter.

### US-07 — Filter and sort the collection

**As a** library user, **I want** to filter photos by type and change their order, **so that** I can organize the visible collection.

- Choosing JPEG, PNG, or WebP shows photos of that type; **All types** restores all types.
- The filter can be combined with filename search.
- Sort choices are newest first, oldest first, name A–Z, and name Z–A.
- Changing sort order changes display order without adding or removing photos.
- Search and type filters remain applied when sorting changes.

### US-08 — Inspect a photo

**As a** library user, **I want** to open a larger view of a photo, **so that** I can inspect it.

- Activating a card’s view action opens a dialog with the selected image and filename.
- The dialog closes with its Close button, Escape, or a click on the backdrop.
- The dialog can be opened for each photo card.

### US-09 — Remove a photo

**As a** library user, **I want** to remove a photo, **so that** I can keep the collection up to date.

- Activating a card’s remove action removes only that photo.
- The count, search results, and filters update after removal.
- Removing the final photo shows the empty collection message.
- Removing a photo currently shown in the detail dialog closes the dialog.
- Removal is saved and remains in effect after navigation or reload.

## End-to-end journeys

1. **Preview and navigate:** open Home → move through the carousel → open Library.
2. **Add and persist:** add a valid image → verify its card and count → return Home → reload → verify the photo remains.
3. **Find and inspect:** search by part of a filename → open a result → close with Escape.
4. **Filter and sort:** choose a file type → change sort order → verify only matching photos remain and their order changes.
5. **Reject an upload:** select an unsupported or oversized file → verify the error message and unchanged collection count.
6. **Remove and recover:** remove photos until empty → verify the empty state → add a valid photo → verify it appears.

## Unit-test candidates

- Search normalization and substring matching.
- MIME type and size validation, including exactly 10 MB and larger than 10 MB.
- Filter composition with search.
- Filename and date sorting.
- Carousel next/previous wrapping for zero, one, and multiple photos.
- Local-storage parsing fallback and serialization behavior.
- Add/remove operations and count consistency.

## Component-test candidates

- Home carousel renders at most three images and responds to navigation controls.
- Library cards, filenames, count, and empty/no-results messages render correctly.
- Search, type filter, and sort controls update visible cards.
- Valid and invalid file selections update the collection and upload alert appropriately.
- Photo details open and close through the supported controls.
- Navigation links render the correct route content.

## Current limitations and test notes

- Persistence is local to one browser profile and device; there is no account or cloud synchronization.
- Uploaded image data is stored as data URLs in `localStorage`. Browser storage has a limited quota; saving can fail when the quota is exceeded or storage is unavailable. The current UI does not report that persistence failure.
- Upload type validation uses the browser-reported MIME type. It does not inspect file contents.
- The Home preview is randomly selected when the Home component renders, and can contain fewer than three photos if the collection has fewer than three.
- The detail dialog supports closing with Escape and backdrop click, but currently does not trap keyboard focus or restore focus to the card that opened it.
- Date-added sorting is based on timestamps; photos added in the same millisecond may have equal sort values.
- Account management, sharing, cloud storage, editing, and permanent server-side storage are not part of the current app.

## Testing experiment sequence

1. Set up unit, component, and browser test tools for this React app.
2. Test pure logic such as validation, search, filtering, sorting, carousel movement, and storage parsing.
3. Test visible component behavior for the controls, cards, dialogs, messages, and route navigation.
4. Test complete journeys such as adding a photo, navigating away, reloading, and confirming persistence.
5. Repeat tests to look for flaky behavior, restructure code to examine test fragility, and use mutation testing to see whether the suite catches deliberate faults.
6. Record bugs caught, setup/run time, maintenance effort, and limitations in the learning log.
