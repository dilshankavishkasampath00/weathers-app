# Quick GitHub Setup Guide

## 1. Create GitHub Repository

1. Go to https://github.com/new
2. Create repository named: `weather-app`
3. Do NOT initialize with README/gitignore
4. Click "Create repository"

## 2. Connect Your Local Repository

Copy and run these commands in your project directory:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/weather-app.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your GitHub username**

## 3. Install Deployment Package

```bash
npm install --save-dev gh-pages
```

## 4. Update package.json

In `package.json`, update the homepage URL:

```json
"homepage": "https://YOUR_USERNAME.github.io/weather-app",
```

Commit and push:
```bash
git add package.json
git commit -m "Update homepage URL"
git push
```

## 5. Enable GitHub Pages

1. Go to your repository: https://github.com/YOUR_USERNAME/weather-app
2. Click **Settings** → **Pages**
3. Under "Build and deployment":
   - Source: "GitHub Actions"
   - Click Save

4. Wait 1-2 minutes for deployment
5. Your app will be live at: **https://YOUR_USERNAME.github.io/weather-app**

## 6. How It Works

- GitHub Actions automatically builds your app when you push to `main`
- The built files are deployed to GitHub Pages
- Any future pushes will trigger automatic redeployment

## That's It!

Your weather app is now live on the internet! 🎉

For more details, see `DEPLOYMENT.md`
