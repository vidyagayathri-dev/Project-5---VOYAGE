# VOYAGE — Titanic Survival Predictor (Netlify edition)

Static HTML/CSS/JavaScript frontend that runs the same exported Scikit-learn Decision Tree in the browser.

## Prepare the model file
1. Copy your existing `model.joblib` from the original Project 05 folder into this folder.
2. In VS Code terminal, install joblib and scikit-learn if needed: `pip install joblib scikit-learn`.
3. Run: `python export_model.py`. This creates `model.json`.
4. Test by opening this folder with VS Code Live Server or deploy it to Netlify.

## Netlify deploy
Push the contents of this folder (including `model.json`) to GitHub. In Netlify choose Add new project → Import an existing project → GitHub → select the repository. Set Build command to blank and Publish directory to `.`. Deploy.

The browser evaluates the exported tree locally; no Flask server is required. This is an educational model based on the Titanic dataset, not real-world advice.
