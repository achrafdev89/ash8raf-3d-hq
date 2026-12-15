# Publish your portfolio on GitHub

This is the recommended demo-only showcase, not your real working folder. It contains the browser simulation and its front-end source, not the full private implementation, credentials, or business data. **Never copy in your personal .env.local, SQLite files, vault key, backups or real client records.**

## 1. Create the repository

- Sign into GitHub as achrafdev89 and select New repository.
- Name it **ash8raf-3d-hq** (exactly). The supplied static build uses this repository path.
- Description: Interactive 3D AI workforce management dashboard built with Next.js, React, Three.js and a secure local Node.js/SQLite backend.
- Choose Public for this demo-only portfolio showcase if you are comfortable with others viewing and forking the front-end code. Keep the full business implementation in a separate private repository or local folder. You can begin private while reviewing the files and change the visibility afterward.
- Do not initialize with another README. The package already includes one.

## 2. Upload the extracted project

Extract the ZIP to a new folder. Open the inner ash8raf-3d-hq folder. Upload its **contents**, not the outer ZIP or another nested folder. The root of the repository needs README.md, package.json, demo/, docs/, screenshots/, and the other supplied files.

GitHub Desktop or Git from VS Code is recommended to preserve hidden files, such as .gitignore and docs/.nojekyll. If using Git, run the following from the extracted folder after creating your empty repository:

```bash
git init -b main
git add .
git status
git diff --cached --stat
git commit -m "Showcase Ash8raf 3D HQ Secure Business Edition"
git remote add origin https://github.com/achrafdev89/ash8raf-3d-hq.git
git push -u origin main
```

Review the staged files before the commit. Do not sign into GitHub using your OpenAI key; use your existing GitHub authentication. If you use the browser uploader, ensure all nested folders and hidden files are included, especially docs/.nojekyll; the latter lets Pages serve the _next folder.

## 3. Publish the interactive demo

1. In the repository, open **Settings → Pages**.
2. Under Build and deployment choose **Deploy from a branch**.
3. Set branch to **main** and folder to **/docs**.
4. Save. Wait for GitHub to report the deployment and open the link shown in Pages.
5. With the recommended repository name and account, the expected URL is https://achrafdev89.github.io/ash8raf-3d-hq/ (not live until your deployment succeeds).
6. Set the repository's About website to the deployed URL, and pin the repo on your profile.

The docs directory is already built. No API key, server, secret or GitHub Actions deployment configuration is required. If you change the repository name, rebuild the static demo with HQ_DEMO_BASE_PATH set to /your-repo-name and copy the new export to docs, retaining .nojekyll.

The live web demo is **not** the authenticated local app. It uses temporary fictional records, template responses, and no backend or external API calls; reset discards changes. Do not expose the real private server through port forwarding, tunneling, reverse proxy or GitHub Pages.

## 4. Protect your private edition

- Keep the business installation and its user-profile vault separate. Do not publish real business records or credentials even to a private repository.
- Enable available secret scanning, push protection and Dependabot alerts in repository settings. Rotate exposed secrets immediately if a leak occurs.
- No open-source license is selected in this package. Decide on licensing only if you want others to reuse your code; public GitHub repositories can still be viewed and forked. Verify rights to artwork before publication.
- If keeping the full implementation proprietary, publish the demo source or static demo and screenshots in a separate public repository instead of sharing the full server source.
