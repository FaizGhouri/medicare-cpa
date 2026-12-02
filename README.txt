MEDICARE CPA — VERCEL DEPLOYMENT READY

Files:
- index.html: original Medicare CPA form interface
- api/ping.js: Vercel serverless endpoint used by the form at /api/ping
- vercel.json: Vercel project configuration

Deploy with Git:
1. Create/import a GitHub repository and upload all files in this folder.
2. In Vercel choose Add New > Project and import that GitHub repository.
3. Framework Preset: Other. Root Directory: ./ . Build Command: leave empty. Output Directory: leave empty.
4. Deploy.

Or from this folder run: npx vercel, then npx vercel --prod.

Static settings kept server-side: TrackDrive Number 8445113647; Traffic Source ID 1055.
The form's TrackDrive response must still be tested with an authorized test lead after deployment.
