# Building planning ecosystems that survive political cycles

Test render of an event report page in the register measured from two IISD ENB side-event pages.

## What is here

- `index.html` page, self-contained except for the images in `images/`
- `images/` five photographs from the session gallery, resized to 1600px
- `draft.md` the source text the page is rendered from
- `meta.json` page fields (kicker, date, place, organiser, contact, credit)
- `audit.txt` the draft measured against the register spec

## Publish on GitHub Pages

    git init && git add . && git commit -m "event report"
    gh repo create <name> --public --source . --push
    gh api -X POST repos/ElectrifySimon/<name>/pages -f source[branch]=main -f source[path]=/

## Facts and their sources

- Event, dates, venue, session title and time: IRENA event page, Energy Planning Week 2026.
- Session content: the source notes supplied with the request.
- Every gap flagged in the notes is listed under Sourcing notes at the foot of the page and is not filled in the text.
- Photographs: Benjamin Westhoff, session gallery. Captions are descriptive because no nameplate is legible.
