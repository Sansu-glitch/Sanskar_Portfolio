"""Run from the existing portfolio repository after copying the new files."""
from pathlib import Path

root = Path(__file__).resolve().parent
app = root / "src" / "App.tsx"
text = app.read_text(encoding="utf-8")
imp = "import PortfolioChat from './components/PortfolioChat';"
mount = "      {stage === 'home' && !playing && !project && !resumeOpen && <PortfolioChat />}"
anchor = "      <Suspense fallback={null}>"
if imp not in text:
    old = "import FinalCTA from './components/FinalCTA';"
    if text.count(old) != 1:
        raise SystemExit("App.tsx imports changed; follow the manual instructions.")
    text = text.replace(old, old + "\n" + imp, 1)
if mount not in text:
    if "<PortfolioChat" in text or text.count(anchor) != 1:
        raise SystemExit("App.tsx layout changed; follow the manual instructions.")
    text = text.replace(anchor, mount + "\n\n" + anchor, 1)
app.write_text(text, encoding="utf-8")
ignore = root / ".gitignore"
rules = ignore.read_text(encoding="utf-8") if ignore.exists() else ""
for rule in (".env", ".env.local", "backend/.env", "backend/.venv/", "backend/__pycache__/"):
    if rule not in rules.splitlines():
        rules += "\n" + rule + "\n"
ignore.write_text(rules, encoding="utf-8")
print("Chat widget mounted; environment files ignored. Review git diff before committing.")
