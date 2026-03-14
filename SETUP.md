# Fix "npm not found" – Install Node.js (macOS)

Node.js is not installed on your Mac. Install it using one of these options.

## Option 1: Homebrew (recommended if you use Homebrew)

```bash
brew install node
```

Then close and reopen your terminal, and run:

```bash
cd /Users/priyasharma/Desktop/mongo
npm install
npm start
```

## Option 2: Official installer

1. Go to **https://nodejs.org**
2. Download the **LTS** version for macOS
3. Run the installer and follow the steps
4. Restart your terminal, then:

```bash
cd /Users/priyasharma/Desktop/mongo
npm install
npm start
```

## Option 3: nvm (Node Version Manager)

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
```

Close and reopen the terminal, then:

```bash
nvm install --lts
cd /Users/priyasharma/Desktop/mongo
npm install
npm start
```

---

After Node is installed, `node --version` and `npm --version` should work. Then run `npm install` and `npm start` in this project folder.
