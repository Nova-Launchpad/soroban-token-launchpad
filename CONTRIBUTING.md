# Contributing to Nova Launch

Welcome to the future of fair launches! We appreciate your help in building this public good for the Stellar ecosystem.

##  Contribution Workflow

### 1. Branch Naming Convention
Please follow this strict convention for all branches:
* `feat/[issue-number]-short-description` (e.g., `feat/12-add-freighter-auth`)
* `fix/[issue-number]-short-description`
* `docs/readme-updates`

### 2. Validation
Before opening a Pull Request, you MUST run the Turborepo build pipeline:
```bash
npm run build
```
Ensure all Next.js builds and Rust WebAssembly targets compile without warnings.

### 3. Pull Request Template
When opening a PR, copy and paste this template into the description box:
```markdown
### Description
[Describe your changes. Include context on why this implementation was chosen.]

### Fixes Issue
Fixes #[Issue Number]

### Affected Files
* `path/to/file1`
* `path/to/file2`

### Testing Instructions
1. Run `npm run build`
2. [Add specific UI or Contract testing steps here]
```