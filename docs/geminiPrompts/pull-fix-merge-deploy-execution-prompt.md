# Pull + Build/Lint Fix + Dependabot Merge + Deploy Prompt

Use this as a strict execution checklist and run all steps in order without skipping.

## Objective
Bring local production branch up to date, fix all lint/type/build errors, merge pending Dependabot branches into production, validate, and deploy to Firebase App Hosting.

## Required Sequence
1. Git sync:
- Run: git pull --rebase origin production
- If local changes exist, preserve them safely (stash with -u or commit) and continue.

2. Fix build/lint issues:
- Run: npm run lint
- Run: npm run build
- Resolve all warnings/errors that fail CI quality gates, including TypeScript type errors and unused imports.

3. Re-validate:
- Run: npm run lint
- Run: npm run build
- Ensure both pass before any merges.

4. Merge pending Dependabot branches:
- Detect unmerged branches:
  git branch -r --no-merged origin/production | findstr dependabot
- Merge each branch into production with a merge commit:
  git merge --no-ff origin/<dependabot-branch>
- Resolve conflicts if present.

5. Post-merge validation:
- Run: npm install
- Run: npm run lint
- Run: npm run build
- Optionally run: npm test -- --run

6. Deploy:
- Run: firebase deploy --only apphosting --project spotlight-local-4whxz --non-interactive
- If deploy auth fails, report exact auth/permission blocker and required credentials/roles.

## Output Requirements
- Report commands run.
- Report exact pass/fail status for lint, build, tests, and deploy.
- List merged Dependabot branches.
- If blocked, provide actionable next step to unblock.
