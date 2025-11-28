# GitHub Pages Deployment Guide

This guide will help you deploy your React Weather App to GitHub Pages for live hosting.

## Prerequisites

- GitHub account
- Git installed on your machine
- Node.js and npm installed

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com/new) and create a new repository
2. Name it `weather-app`
3. Do NOT initialize with README (we already have one)
4. Click "Create repository"

## Step 2: Initialize Git and Push to GitHub

In your project directory, run these commands:

```bash
git init
git add .
git commit -m "Initial commit: Weather app with React and Vite"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/weather-app.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Install gh-pages Package

```bash
npm install --save-dev gh-pages
```

## Step 4: Update Configuration

✅ The following files have already been updated:

- **vite.config.js**: Added `base: '/weather-app/'` for correct asset paths
- **package.json**: Added deployment scripts and homepage URL
- **.github/workflows/deploy.yml**: GitHub Actions workflow for automatic deployment

Update the `homepage` URL in `package.json`:
- Change `YOUR_USERNAME` to your GitHub username

## Step 5: Deploy Options

### Option A: Automatic Deployment with GitHub Actions (Recommended)

The workflow file is already configured. Simply:
1. Push your code to the `main` branch
2. GitHub Actions will automatically build and deploy to GitHub Pages

### Option B: Manual Deployment

Run this command to build and deploy:

```bash
npm run deploy
```

## Step 6: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Build and deployment":
   - Source: Select "Deploy from a branch"
   - Branch: Select `gh-pages`
   - Click **Save**

4. Wait 1-2 minutes for the build to complete
5. Your site will be live at: `https://YOUR_USERNAME.github.io/weather-app`

## Step 7: Update package.json Homepage

After creating your repository, update `package.json`:

```json
"homepage": "https://YOUR_USERNAME.github.io/weather-app",
```

Then commit and push:
```bash
git add package.json
git commit -m "Update homepage URL"
git push
```

## Troubleshooting

### Pages not showing up
- Ensure the `gh-pages` branch exists in your repository
- Check GitHub Pages settings are enabled
- Wait 2-3 minutes for deployment to complete

### Assets not loading (404 errors)
- Verify `base: '/weather-app/'` is in `vite.config.js`
- Clear browser cache (Ctrl+Shift+Delete)

### Deployment fails
- Check GitHub Actions tab for build errors
- Ensure all dependencies are installed: `npm install`
- Verify Node.js version compatibility

## Making Updates

After deployment, any changes you push to the `main` branch will automatically redeploy:

```bash
git add .
git commit -m "Update: description of changes"
git push origin main
```

GitHub Actions will handle the build and deployment automatically.

## Resources

- [GitHub Pages Documentation](https://pages.github.com/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#github-pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
