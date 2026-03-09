# Kogi

Kogi is a static web app focused on helping users slow down and return to a calmer state through reflection, sensing, and place-based prompts.

## Local preview

Open `index.html` directly, or run a local static server:

```bash
cd /Users/chase.wang/AviaUnityCore/Kogi
python3 -m http.server 4173
```

Then visit `http://127.0.0.1:4173`.

## Deploy to GitHub Pages

This project uses relative asset paths, so it can be deployed directly from the repository root with GitHub Pages.

1. Push this folder to a GitHub repository.
2. In the repository, open `Settings > Pages`.
3. Under `Build and deployment`, choose `Deploy from a branch`.
4. Select the `main` branch and the `/ (root)` folder.
5. Save and wait for the site URL to be published.

## Files

- `index.html`: App structure
- `styles.css`: Visual design and layout
- `app.js`: Onboarding and interaction logic
