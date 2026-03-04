# GitHub Setup Guide

This guide will help you push your AI Content Creator project to your personal GitHub repository.

## Step 1: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com) and log in to your account
2. Click the **+** icon in the top right and select **New repository**
3. Name it `AI-Content-Creator`
4. Choose **Public** (if you want to share it) or **Private** (for personal use)
5. Do NOT initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 2: Update Repository Reference

Update the repository URL in `package.json` to point to your GitHub:

```json
"repository": {
  "type": "git",
  "url": "git+https://github.com/YOUR-USERNAME/AI-Content-Creator.git"
}
```

Replace `YOUR-USERNAME` with your actual GitHub username.

## Step 3: Setup Git and Push to GitHub

Open PowerShell or Command Prompt in your project directory and run these commands:

### First time setup only:

```bash
# Check if git is already initialized
git status

# If not initialized, initialize the repo
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: AI Content Creator platform with LangGraph backend"

# Add your GitHub repository as origin
git remote add origin https://github.com/YOUR-USERNAME/AI-Content-Creator.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### If git is already initialized:

```bash
# Update the remote origin to your GitHub
git remote set-url origin https://github.com/YOUR-USERNAME/AI-Content-Creator.git

# Check the current status
git status

# Stage all changes
git add .

# Commit changes
git commit -m "Update README and setup files for AI Content Creator"

# Push to GitHub
git push -u origin main
```

## Step 4: Verify on GitHub

1. Go to your repository on GitHub: `https://github.com/YOUR-USERNAME/AI-Content-Creator`
2. You should see all your files with the updated README
3. You should NOT see `.env` files (they're properly ignored)

## Step 5: Configure Repository Settings (Optional)

On GitHub, go to your repository **Settings** and configure:

### General

- Description: "AI Content Creator - AI-powered trending topic discovery and script generation"
- Website: Leave blank or add your deployed URL
- Topics: Add `ai`, `content-creation`, `script-generator`, `langgraph`, `nextjs`

### Visibility

- Choose Public or Private based on your preference

### Enable Issues & Discussions (Optional)

- Useful if you want to accept contributions

## Important Notes

⚠️ **Environment Variables**

- Never commit files containing API keys
- `.env` files are automatically ignored by `.gitignore`
- Users will need to create their own `.env` file from `.env.example`

✅ **First time setup**

1. `.env.example` file is included for reference
2. Users should copy it to `.env` and add their own keys
3. The actual `.env` file is not tracked by git

## Making Updates

After you've pushed to GitHub, future updates are easy:

```bash
# Make changes to your files
# Then...

git add .
git commit -m "Your commit message describing the changes"
git push
```

## Troubleshooting

### Authentication Issues

If you get a "Permission denied" error:

1. Make sure you're logged into GitHub
2. Use **Personal Access Token** instead of password:
   - Go to GitHub Settings > Developer settings > Personal access tokens
   - Create a new token with repo access
   - Use the token as your password

### Remote Already Exists

```bash
# If you get "remote origin already exists" error:
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/AI-Content-Creator.git
```

### Clear Local Changes

```bash
# To start fresh (be careful!)
git reset --hard
```

---

Once completed, your repository will be live on GitHub and ready to share!
