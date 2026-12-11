# Yaa Creations website

Built with Next.js (App Router). Needs Node.js.

    npm install
    npm run dev      # local development at http://localhost:3000
    npm run build    # production build
    npm start        # serve the production build

Host it anywhere that runs Next.js (for example Vercel, or your own Node server).

## Layout

- `app/`: one folder per page (`app/about/page.jsx` is `/about`). `app/page.jsx` is Home. `app/layout.jsx` holds what every page shares.
- `components/`: menu (`Header`), `Footer`, loader/transition/cursor (`SiteEffects`), page animations, and the contact chat.
- `lib/`: globe, journey map and shared motion helpers.
- `styles/`: colours and fonts are variables at the top of `main.css`.
- `public/`: `logo.svg` and `mark.svg` are traced from `logo-original.png`. Service illustrations are in `public/services/`.
- Life at Yaa gallery (`components/MemoryWall.jsx`): to use a real photo, put it in `public/life/` and add `photo` to its entry.
- Footer landscape: four drawn layers in `public/footer/`.
- Contact chat (`components/ContactChat.jsx`): there is no server. Answers open in WhatsApp or the email app and the visitor presses send. Budget ranges are in the same file.
- `_vite-backup/`: the earlier non-Next.js version. Delete it once you are happy.

## Before launch

Search for `className="ph"` and `Client logo`.

- [ ] Photos: CEO, Journey years (`public/journey/`), Life at Yaa moments (`components/MemoryWall.jsx`)
- [ ] Real product screenshots (Home and Products)
- [ ] Client logos, with permission (`components/ClientsMarquee.jsx`)
- [ ] Confirm the budget ranges in the contact chat
- [ ] Office street address (the Contact map shows Rasipuram town)
- [ ] Check +91 90801 85828 receives WhatsApp messages
- [ ] Proof for the "100+ projects" figure
- [ ] Open the Times of India, Economic Times and Doc DentQ links and check them by eye
- [ ] Confirm TurfyLock and Aarudam AI should be listed (not on yaacreations.com when checked on 10 December 2026)
