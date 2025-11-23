# Deploying to Vercel

Follow these steps to deploy your Task Manager application to Vercel with a PostgreSQL database.

## 1. Push to GitHub
1. Create a new repository on GitHub.
2. Push your code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

## 2. Create Vercel Project
1. Go to [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** -> **"Project"**.
3. Import your GitHub repository.
4. **Important:** If your project is in a subdirectory (e.g., `bot`), you must configure the **Root Directory** setting:
   - In the "Configure Project" screen, find "Root Directory".
   - Click "Edit" and select the folder containing your project (e.g., `bot`).
   - This ensures Vercel finds your `package.json` and `src` directory.

## 3. Configure Database (Vercel Postgres)
1. In the project configuration screen, click **"Storage"** tab (or set it up later in the dashboard).
2. Click **"Connect Store"** -> **"Create New"** -> **"Postgres"**.
3. **Custom Prefix:** Leave this empty (it defaults to `POSTGRES`) or type `POSTGRES`. This matches our Prisma configuration.
4. Accept the terms and click **"Create"**.
4. Once created, Vercel will automatically add the necessary Environment Variables (`POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING`, etc.) to your project.

## 4. Configure Environment Variables
Ensure the following environment variables are set in Vercel (Settings -> Environment Variables):
- `NEXTAUTH_SECRET`: Generate a random string (e.g., `openssl rand -base64 32`).
- `NEXTAUTH_URL`: Set to your Vercel deployment URL (e.g., `https://your-project.vercel.app`).

## 5. Deploy
1. Click **"Deploy"**.
2. Vercel will build your application.
3. Once deployed, the build might fail initially if the database schema isn't pushed.

## 6. Initialize Database
After deployment (or during build if you add a build command), you need to push the schema to the database.
You can do this locally if you connect to the remote DB, or use the Vercel CLI.

**Recommended:** Add a `postinstall` script in `package.json` to generate the client:
```json
"scripts": {
  "postinstall": "prisma generate"
}
```

**To push schema:**
You can run this locally if you copy the `POSTGRES_PRISMA_URL` from Vercel to your local `.env` file:
```bash
npx prisma db push
```

## 7. Verify
Visit your deployed URL, register a new user, and start managing tasks!

## Troubleshooting

### "Couldn't find any pages or app directory"
This error occurs when Vercel runs the build command in a directory that doesn't contain your `src` folder.

**How to fix:**
1. Go to your **Vercel Project Dashboard**.
2. Click on **Settings** -> **General**.
3. Find the **Root Directory** section.
4. Click **Edit**.
5. Select the `bot` folder (or whatever folder contains your `package.json` and `src` folder).
6. Click **Save**.
7. Go to **Deployments** and click **Redeploy** on the failed deployment.
