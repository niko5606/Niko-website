# Mark Niko Lingad – Portfolio

Designed and built by Mark Niko Lingad.

Static site (HTML, CSS, JavaScript). No build step.

## Files
- `index.html` – home: hero, services, video, about, work, tools, experience, contact, footer
- `project-jackiesellz.html`, `project-sierra-pacific.html` – case studies
- `services.html` – overview, plus one page per service: `gohighlevel-crm-setup.html`, `workflow-automation.html`, `ai-chatbots.html`, `email-automation.html`, `booking-systems.html`, `website-development.html`
- `work.html`, `how-i-work.html`, `about.html`, `tools.html`, `missed-lead-calculator.html`, `faq.html`, `book-a-call.html`, `privacy.html`, `terms.html`

The navigation bar and footer are repeated in every HTML file, so a change to either must be made in all of them.
- `style.css`, `script.js` – styles and interactions
- `options.js` – the "See my options" question form. Edit the questions at the top of the file.
- `assets/` – photos, screenshots, resume

If you are updating an existing site, replace all the HTML, CSS and JS files and keep your own `assets` folder.

## Run locally
Open `index.html`, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## No personal photos
The site is text-focused. No profile photo is used, and the hero and About sections have no images. Only the project screenshots remain.
JackieSellz section D still needs `assets/img/jackiesellz/d-purchase-workflow.jpg`.

## Add your own video
There are three video slots: the home page, the JackieSellz page and the Sierra Pacific page. Each shows "Video coming soon" until you add a video.

**Option 1: your own file (no code changes).** Export an MP4 (H.264) and save it with exactly these names in `assets/video/`:
- `intro.mp4` (home page)
- `jackiesellz.mp4` (JackieSellz case study)
- `sierra-pacific.mp4` (Sierra Pacific case study)

The slot switches to a video player automatically. Keep files under roughly 50 MB for fast loading, or use YouTube for long videos.

**Option 2: YouTube.** Set `data-video-id` on the `.video` element to the link or 11-character ID, for example `data-video-id="https://youtu.be/XXXXXXXXXXX"`. YouTube takes priority over a local file. For a vertical video (YouTube Shorts), also add the class `video--vertical`. The home page uses this for the introduction video.

## Contact form (Formspree, free tier)
If you turn on Formspree, a calendar or analytics, update `privacy.html` too. It currently says that the forms open the visitor's email app and that there is no tracking.

1. Create a form at https://formspree.io and copy its ID.
2. In `index.html` and `book-a-call.html`, replace `YOUR_FORM_ID` in the form `action`. In `book-a-call.html`, also update the note under the button, which says the form opens an email app.

Until then, the form opens the visitor's email app with the message filled in. The "Copy email address" button works without any setup.

## Deploy
- **Hostinger:** hPanel → Files → File Manager → `public_html`, upload everything (keep the `assets` structure), then enable SSL.
- **Netlify:** drag the folder onto https://app.netlify.com/drop.
- **Cloudflare Pages / GitHub Pages:** push the folder to a repo, no build command.

## Before launch
- Confirm the dates on the experience and education cards.
- Check that you have permission to show client screenshots, and blur private details if needed.
