# cyberkeeper.co.za

Static website for Cyberkeeper. Plain HTML, CSS and JavaScript: no build step, no database, no cookies, no third-party requests.

## Folder layout

```
.cpanel.yml          cPanel deploy instructions (copies public/ to public_html)
README.md            this file (not deployed)
public/              everything in here goes live
  index.html         home page (all sections)
  privacy.html       POPIA privacy notice
  404.html           not-found page
  .htaccess          HTTPS redirect, security headers, caching
  robots.txt, sitemap.xml, favicon.svg
  .well-known/security.txt
  assets/css/style.css
  assets/js/main.js  menu, pricing toggle, scroll effects
  assets/fonts/      self-hosted Plus Jakarta Sans (OFL licence)
  assets/img/        logo.svg, logo-white.svg, og-image.png
```

## One-time setup

### 1. Put it on GitHub
1. Create a new repo on GitHub, e.g. `cyberkeeper-website` (public is simplest; private works with a deploy key, step 2b).
2. Upload the contents of this folder (including the hidden `.cpanel.yml` and `public/.htaccess`), or from a terminal:
   ```bash
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin git@github.com:YOUR-USER/cyberkeeper-website.git
   git push -u origin main
   ```

### 2. Connect cPanel to the repo
1. In `.cpanel.yml`, replace `CPANELUSER` with your cPanel username, commit and push.
2. cPanel > **Files > Git Version Control** > **Create**.
   - Clone URL: `https://github.com/YOUR-USER/cyberkeeper-website.git` (public repo)
   - Repository Path: `repositories/cyberkeeper-website` (NOT inside public_html)
   - Name: `cyberkeeper-website`
3. **Private repo (2b):** cPanel > **SSH Access > Manage SSH Keys** > generate a key, copy the public key into GitHub repo > Settings > Deploy keys (read-only). Then use the SSH clone URL `git@github.com:YOUR-USER/cyberkeeper-website.git`.
4. Back up and clear anything old in `public_html` (keep `cgi-bin` and `.well-known` if present).
5. In Git Version Control > **Manage** > **Pull or Deploy** > **Deploy HEAD Commit**.

### 3. Domain and SSL
- The current site uses GoDaddy **Website Builder**, which is a separate product from cPanel hosting. Make sure cyberkeeper.co.za points to the cPanel hosting account (GoDaddy > Domain > DNS: the `@` A record should be the cPanel server IP shown in cPanel's right-hand sidebar), then remove the domain from Website Builder.
- cPanel > **SSL/TLS Status** > **Run AutoSSL** so HTTPS works. The `.htaccess` forces HTTPS, so do this before deploying, or the site will redirect to a broken HTTPS page.

## Updating the site
1. Edit files, commit and push to GitHub.
2. cPanel > Git Version Control > Manage > Pull or Deploy > **Update from Remote**, then **Deploy HEAD Commit**.

## Common edits
- **Prices:** in `index.html` (Pricing section) AND in the `plans` object at the top of `assets/js/main.js` (the toggle).
- **Contact email:** search for `info@cyberkeeper.co.za`.
- **Headshot:** replace the "D" avatar in the About section with `<img src="/assets/img/dwain.jpg" alt="Dwain, founder of Cyberkeeper" class="avatar">`.
- **Client logos / testimonials:** only add with the client's written permission.

## Checks after go-live
- https://securityheaders.com and https://observatory.mozilla.org (target A/A+)
- https://pagespeed.web.dev
- If anything looks unstyled after a deploy, hard refresh (Ctrl+F5); CSS and JS cache for a week.
- If the site shows a 500 error, a header directive in `.htaccess` is not supported by the host: comment out lines one at a time to find it.
