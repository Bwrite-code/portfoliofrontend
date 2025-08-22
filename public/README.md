# Public Directory

## CV Download Feature

This directory contains static files that are served directly by the Vite development server and will be included in the production build.

### How to Replace the CV File

1. Place your actual CV PDF file in this directory with the filename `CV.pdf`
2. The file will be accessible at `/CV.pdf` in the browser
3. The download button on the homepage is already configured to link to this file

### Important Notes

- Make sure your CV file is named exactly `CV.pdf` (case-sensitive)
- If you want to use a different filename, update the link in `src/pages/Home.tsx`
- The current CV.pdf is just a placeholder and should be replaced with your actual CV