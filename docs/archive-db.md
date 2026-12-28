# Tones Archive

The **Tones Archive** is a community-submitted gallery of tone combinations. It is currently disabled so the app can run as a static site.

## Behavior

### Submitting tones

- Submission is only available when at least one tone is currently active in the URL.
- In the `???` menu, the user can enter a short description (up to 60 characters; the input placeholder suggests three random descriptive words like _"warm, fuzzy, and dreamy"_) and click **submit**.
- Submitting saves the description alongside the current sharing URL (encoding the active tone frequencies) and briefly displays `_ty:)_` before clearing the input.

### Moderation

- New submissions are not shown publicly until manually approved.
- Only approved entries appear in the archive.

### Browsing & loading archived tones

- Clicking **⏦Tones Archive⏦** in the menu switches the panel to the archive view (with a `<< back` link to return to the menu).
- Approved entries are listed newest-first by their description (showing `⏦loading⏦` while fetching).
- Clicking any entry loads its saved tone frequencies into the synth, replacing the current frequencies.

---

_The previous implementation is preserved at git tag `archive-db`._
