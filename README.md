# IMPACTRA Africa

A static, responsive IMPACTRA website with the homepage sections for programme highlights, application guides, featured programmes, private/public support choices, daily support, member benefits, sharing, FAQs and site navigation.

## Run locally

From the project directory, start a simple static server:

```powershell
python -m http.server 5500
```

Then open <http://localhost:5500/>.

## Deploy to Vercel

This project is static HTML, CSS and JavaScript; it has no build step or backend. Import the GitHub repository into Vercel and use the project root as the output directory. Alternatively, deploy with the Vercel CLI:

```powershell
npm install -g vercel
vercel
vercel --prod
```

Connect the Vercel project to the GitHub repository to deploy future commits automatically.

## Signup and payment handoff

The signup form is a client-side demonstration and does not create accounts or process payments. After the user confirms payment, the site opens a Telegram chat with a prepared message containing the submitted name, email, phone, plan and invitation code. The user must review and send that message, then attach their payment evidence. Password fields are not included in the Telegram message.

## Project files

- `index.html` — homepage sections, navigation, signup form and payment details
- `styles.css` — responsive page styles
- `script.js` — navigation, form validation and Telegram draft handoff
- `assets/` — local images, icon files and font
