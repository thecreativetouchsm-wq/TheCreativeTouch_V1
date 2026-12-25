# The Creative Touch

Run `npm ci` on a fresh checkout, then `npm run dev` and open http://localhost:3000.

Next.js App Router serves complete HTML documents through static GET handlers. Edit the original pages under templates/ and shared scripts and media under public/. Restart development after adding pages. Root-level .html files are discovered automatically. The homepage also loads at / and templates/admin/index.html loads at /admin/. The separate /admin.html is preserved.

Run npm run build, then npm test to compare the production responses against the files. Use npm start for production on a Node.js server with the project and build output. Rebuild after template changes. This setup requires Next.js hosting. Uploading the source folder to a static host will not run the app.


