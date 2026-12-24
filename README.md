# Jay Mike Palang — Developer Portfolio

Personal portfolio website hosted on **GitHub Pages** (`https://mikeee-21.github.io/`), built with semantic **HTML5**, **Tailwind CSS v4**, and lightweight **vanilla JavaScript**.

---

## How to Customize & Update Content

All projects, skills, education, certifications, and social links live in one file: **`js/data.js`**.

1. **Swap in your cutout portrait photo:**
   - Remove the background of your photo (e.g., via `remove.bg` or Canva Background Remover) and save it as `assets/img/portrait.png`.
   - Open `js/data.js` and change `portraitImage` from `"assets/img/portrait-placeholder.svg"` to `"assets/img/portrait.png"`.
2. **Add your Resume PDF:**
   - Place your resume at `assets/Jay_Mike_Palang_Resume.pdf` (matching `resumeUrl` in `js/data.js`).
3. **Add project screenshots or live demo URLs:**
   - Save screenshots inside `assets/img/projects/` and update the `projects` array in `js/data.js`.
4. **Activate the free Contact Form (Web3Forms):**
   - Get a free access key at https://web3forms.com/ (takes 30 seconds, no credit card) and paste it into `web3formsAccessKey` inside `js/data.js`.

---

## Local Preview & CSS Build

```powershell
# Install Tailwind CSS CLI (first time only)
npm install

# Rebuild CSS after editing index.html or src/input.css
npm run css:build

# Preview locally (Python built-in static server)
python -m http.server 5500
```
Open `http://127.0.0.1:5500/` in your browser.

---

## Deploying Updates to GitHub Pages

```powershell
git add .
git commit -m "Update portfolio content"
git push origin main
```
GitHub Pages automatically publishes the latest version to **`https://mikeee-21.github.io/`** within ~30–60 seconds.
