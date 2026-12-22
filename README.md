# ShastraSangrah

A free web library for reading Hindu scriptures: the Vedas, Upanishads, Gitas, epics and Smriti texts in one place.

**Live site:** https://shastra-sangrah.vercel.app

![ShastraSangrah logo](public/homeimage/shashtrasangrahlogo.png)

## Why

Hindu scriptures are scattered across PDFs, scans and separate websites, often without a comfortable way to read them. ShastraSangrah brings them together with no sign-up and no cost, and keeps many of the texts as structured JSON so that verses, translations and commentary can be shown side by side.

## What you can read

| Category | Available | Format |
|---|---|---|
| Vedas | Rigveda, Samaveda, Yajurveda, Atharvaveda | PDF reader |
| Upanishads | Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Aitareya, Shvetashvatara | Structured text |
| Gitas | Bhagavad Gita, Anu Gita (Hindi and English), Ashtavakra Gita (Hindi) | Structured text |
| Gitas | Ashtavakra Gita (English) | EPUB reader |
| Epics | Ramcharitmanas, Mahabharata (Hindi, English and BORI critical edition) | EPUB reader |
| Smriti | Manusmriti | Structured text |

**Not available yet:** Ramayana (Hindi and English), and the Taittiriya, Chandogya and Brihadaranyaka Upanishads. These have a page on the site, but the text has not been added.

## Features

- Sanskrit verses with Hindi and English translations, and commentary for many texts
- EPUB reader that keeps your reading position in the URL
- PDF reader with page navigation
- Search for a scripture by name
- Forms to request a book, report a bug or get in touch

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) and React 18
- Tailwind CSS
- [react-reader](https://github.com/gerhardsletten/react-reader) for EPUB files
- [react-pdf-viewer](https://react-pdf-viewer.dev/) for PDF files

## Run locally

You need Node.js 18.17 or later.

```bash
git clone https://github.com/MR-Shivam-Tiwari/ShastraSangrah.git
cd ShastraSangrah
npm install
npm run dev
```

Then open http://localhost:3000.

Reading works without any configuration. The book request, bug report and contact forms need a separate backend, which is not part of this repository. To use them, create a `.env.local` file:

```bash
NEXT_PUBLIC_API_URL=https://your-backend.example.com
```

The admin area at `/vedadmin` stays closed until these two server-only variables are set:

```bash
ADMIN_PASSWORD=at-least-12-characters
ADMIN_SESSION_SECRET=at-least-32-random-characters   # openssl rand -hex 32
```

This login protects the admin pages only. The backend must do its own check before it returns or deletes any submissions.

## Project structure

```text
app/
  scriptures/
    vedas/       Rigveda, Samaveda, Yajurveda, Atharvaveda
    upnishad/    Upanishads
    geeta/       Bhagavad Gita, Anu Gita, Ashtavakra Gita
    epics/       Ramcharitmanas, Mahabharata
    smriti/      Manusmriti
  booksearch/    Search by title
  Quote/         Quotes shown on the site
public/          Images and icons
```

Structured texts are stored next to the page that shows them, for example [`app/scriptures/upnishad/1/isha/isha.json`](app/scriptures/upnishad/1/isha/isha.json). Most Upanishad entries follow this shape, with small differences between texts:

```json
{
  "id": "...",
  "mantraNumber": "...",
  "shlok": "Sanskrit verse",
  "translationHindi": "...",
  "translationEnglish": "...",
  "commentaryHindi": "...",
  "commentaryEnglish": "..."
}
```

## Contributing

Contributions are welcome, especially:

- corrections to verses, translations or commentary
- the missing texts listed above
- accessibility and mobile reading improvements

Please open an issue first for larger changes. For any new text, mention its source and confirm that it can be shared freely.

## License

No license has been chosen for this repository yet. Translations, commentaries and editions may belong to their respective publishers, so please check the source before reusing them.
