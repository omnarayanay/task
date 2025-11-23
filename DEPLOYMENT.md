# Simple Deployment Guide (Vercel)

## 1. Prepare Vercel Project
1. Go to [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Add New...** -> **Project**.
3. Import your GitHub repository.
4. **IMPORTANT**: In "Configure Project", set **Root Directory** to `bot` (click Edit).

## 2. Add Database (Vercel Postgres)
1. In the project setup, click the **Storage** tab.
2. Click **Connect Store** -> **Create New** -> **Postgres**.
3. Accept terms and create.
4. **Environment Variables**: Vercel will automatically add variables like `POSTGRES_PRISMA_URL`.
   - **CRITICAL STEP**: Go to **Settings** -> **Environment Variables**.
   - Find `POSTGRES_PRISMA_URL` and copy its value.
   - Create a NEW variable called `DATABASE_URL` and paste that value.
   - Find `POSTGRES_URL_NON_POOLING` and copy its value.
   - Create a NEW variable called `DIRECT_URL` and paste that value.

## 3. Add Other Variables
Add these variables in **Settings** -> **Environment Variables**:
- `NEXTAUTH_SECRET`: A random string (e.g., `mysecretpassword123`).
- `NEXTAUTH_URL`: Your Vercel domain (e.g., `https://your-app.vercel.app`).

## 4. Deploy
1. Click **Deploy**.
2. If the build fails, check the logs.
3. Once deployed, go to the **Deployments** tab, click the three dots -> **Redeploy** to ensure all env vars are picked up.

## 5. Initialize Database
Vercel might not automatically push the schema. You can do this from your local machine:
1. Copy the `DATABASE_URL` and `DIRECT_URL` from Vercel.
2. Paste them into your local `.env` file (replace the SQLite ones).
3. Run:
   ```bash
   npx prisma db push
   ```
