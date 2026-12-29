**Git Command,What It Does**


git status,"Checks which files are modified, untracked, or staged"
git add .,Stages all new and changed files for commit
"git commit -m ""Your message""",Saves a local snapshot with a note (include Jira keys like [AT-40] to link in Jira)
"git commit --amend -m ""New message""",Edits your most recent commit message before pushing
git push origin Agile,Uploads your commits to the Agile branch on GitHub
git pull origin Agile,Downloads the latest team changes from GitHub
git rm <filename>,Deletes a file and stages its removal (used for git rm gitignore)


-----------------------------------------------------------------------------------------------------------------------------------------
**2. Project Setup & Dependency Installation (npm)**
# Initialize package.json
npm init -y

# Install Playwright, Cucumber, dotenv, and cross-env
npm install --save-dev @cucumber/cucumber @playwright/test dotenv cross-env

# Install playwright-bdd (for cross-browser hybrid BDD + POM)
npm install --save-dev playwright-bdd

# Install Playwright browser binaries (Chromium, Firefox, WebKit)
npx playwright install

# Install reporting packages
npm install --save-dev allure-playwright allure-cucumberjs allure-js-commons allure multiple-cucumber-html-reporter
----------------------------------------------------------------------------------------------------------------------------------------


3. **Running Tests & Viewing Reports**

Command,What It Does
npm run test:chromium,Generates BDD specs and runs tests in Chromium (3 parallel workers)
npm run test:firefox,Runs tests in Firefox
npm run test:webkit,Runs tests in WebKit (Safari)
npm run test:all,Runs tests across all 3 browsers with 3 parallel workers
npm run test:headed,Runs tests with the browser window visible
npm run bddgen,Compiles .feature files into Playwright specs without running them
npx playwright show-report reports/playwright-report,Opens the built-in Playwright HTML report
npx allure generate reports/allure-results -o reports/allure-report --clean,Generates the Allure HTML report
npx allure open reports/allure-report,Opens the Allure report in your browser
npx cucumber-js --version,Verifies the installed Cucumber.js version

-----------------------------------------------------------------------------------------------------------------------------------------
