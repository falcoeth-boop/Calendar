# Quick Deployment Guide

## 🚀 Deploy to Vercel (Recommended)

### Method 1: GitHub + Vercel (Easiest)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Otherside Events Calendar"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the settings
   - Click "Deploy" 
   - Done! ✅

### Method 2: Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   
3. **Follow prompts and you're live!**

---

## 🎨 Deploy to Netlify

1. **Push to GitHub** (same as above)

2. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select your repo
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy"

---

## 📦 Deploy to GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json:**
   Add these scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.ts:**
   Add base URL:
   ```typescript
   export default defineConfig({
     base: '/YOUR_REPO_NAME/',
     // ... rest of config
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to repo Settings → Pages
   - Source: Deploy from branch → `gh-pages`
   - Save and wait for deployment

---

## ✅ Pre-Deployment Checklist

- [ ] All PNG imports replaced with Unsplash URLs ✅
- [ ] No `figma:asset` imports ✅
- [ ] `index.html` exists ✅
- [ ] `src/main.tsx` exists ✅
- [ ] Dependencies include `react` and `react-dom` ✅
- [ ] Build script in package.json ✅
- [ ] TypeScript configs present ✅

---

## 🧪 Test Build Locally

Before deploying, test the build:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

If all commands work without errors, you're ready to deploy! 🎉

---

## 🔧 Troubleshooting

### Build fails with module errors
- Run `npm install` to ensure all dependencies are installed
- Check that `react` and `react-dom` are in dependencies

### 404 on refresh
- Vercel: Should work automatically with `vercel.json`
- Netlify: Add `_redirects` file with: `/* /index.html 200`
- GitHub Pages: Use Hash Router instead

### Images not loading
- All images use Unsplash URLs now, so they should work
- Check browser console for CORS errors

### TypeScript errors
- Run `npm run build` to see specific errors
- All types should be properly defined

---

## 📝 Environment Variables

This app doesn't require any environment variables! All event data is in the code. To add environment variables later:

1. Create `.env` file (already in .gitignore)
2. Add variables: `VITE_API_KEY=your_key`
3. Access in code: `import.meta.env.VITE_API_KEY`
4. Add to Vercel/Netlify dashboard under Settings → Environment Variables

---

**Need help?** Open an issue on GitHub or check [Vercel docs](https://vercel.com/docs) or [Netlify docs](https://docs.netlify.com)
