# NIET Coding Club Website

A responsive, multi-page website for the NIET Coding Club, built with plain HTML, CSS, and JavaScript. No build step or package installation is required.

## Pages

- `index.html` — club introduction and highlights
- `about.html` — mission, SDG 9, and team
- `events.html` — planned workshops and meetups
- `projects.html` — project showcase placeholder
- `resources.html` — beginner learning links
- `join.html` — client-side membership form validation demo
- `contact.html` — contact details
- `Coding Club Website Modules 4, 5 and Final Sections.docx` — supplied project report for Modules 4 and 5

The site includes a mobile navigation toggle, current footer year, an event filter, and a Join Us form with name, email, mobile number, and message validation plus a live character count. The form is a static demonstration: it validates in the browser, but does not send or store submissions.

## Preview locally

Open `index.html` in a browser. For a local web server, run this from the project folder:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing

1. Verify `rrishabh465@gmail.com` is the correct public contact address before publishing.
2. Update event dates and details when they are confirmed.
3. Add real student projects and get permission before publishing names, photos, or project links.
4. Confirm the contact/location information and club details with the team.

To collect membership entries, connect a form provider or backend and update the form handling in `js/script.js`. Browser-side checks alone are not suitable for protecting or storing real submissions.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder to the repository root, including the report document.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for the Pages deployment to finish. GitHub will show the public website URL in the Pages settings.

The site uses relative asset and page links, so it works from a GitHub Pages project URL as well as a custom domain. For a repository named `niet-coding-club-website` under the GitHub account `rishabh465-web`, the expected Pages address is `https://rishabh465-web.github.io/niet-coding-club-website/` after the repository is created and deployment succeeds. This address is not live until those steps have been completed.
