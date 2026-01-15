# Deploying Lochy Lake to Netlify

## Quick Deploy (Drag & Drop)

The fastest way to deploy:

1. **Create a Netlify account** at https://netlify.com (free)
2. **Drag the entire `lake` folder** into Netlify's dashboard
3. **Done!** Your site will be live at a random URL like `random-name-123.netlify.app`

You can rename it to `lochylake.netlify.app` (or similar) in the site settings.

---

## Deploy from GitHub (Recommended for Updates)

This method lets you update the site by pushing to GitHub.

### 1. Create a GitHub Repository

```bash
# Make sure you're in the lake directory
cd /Users/joshuawold/code/lake

# Create a new repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/lochy-lake.git
git branch -M main
git push -u origin main
```

### 2. Connect Netlify to GitHub

1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub"
4. Select your `lochy-lake` repository
5. Build settings:
   - **Build command:** (leave empty)
   - **Publish directory:** `.` (or leave empty)
6. Click "Deploy site"

### 3. Update Your Site

Whenever you want to update:

```bash
# Edit your files (like data/blogs.json)
git add .
git commit -m "Update blog list"
git push

# Netlify automatically deploys!
```

---

## Custom Domain

To use your own domain (like lochylake.org):

1. Go to your Netlify site settings
2. Click "Domain management" → "Add custom domain"
3. Follow the instructions to update your DNS records

---

## Environment Setup (Optional)

If you want to add environment variables later (for email signup integration, etc.):

1. Go to Site settings → Environment variables
2. Add your keys (like `CONVERTKIT_API_KEY`)
3. You'll need to add serverless functions to use them (see Netlify docs)

---

## Testing Locally Before Deploy

```bash
# In the lake directory
python3 -m http.server 8000

# Visit http://localhost:8000
```

---

## Updating Blog Data

To add/remove blogs, just edit `data/blogs.json` and commit:

```bash
# Edit data/blogs.json
git add data/blogs.json
git commit -m "Add new science blogs"
git push

# Netlify deploys automatically!
```

---

## Troubleshooting

**Q: My site shows a 404 for /readers.html**
A: Make sure all files are committed. Run `git status` to check.

**Q: The JSON file won't load**
A: Check browser console for CORS errors. On Netlify, this won't be an issue.

**Q: Fonts aren't loading**
A: The Inter font loads from Google Fonts. Check your internet connection or the browser console.

---

## What Netlify Gives You (Free Tier)

- ✅ Automatic HTTPS
- ✅ CDN (fast worldwide)
- ✅ Continuous deployment from GitHub
- ✅ Custom domain support
- ✅ Form handling (for email signup)
- ✅ 100GB bandwidth/month

Perfect for a directory site like this!
