---
name: release
description: Release a new version of hamburger-react - review the changes since the last release, choose the version, write the release notes, publish to npm, create the GitHub release and follow up on issues. Use only when the user explicitly asks to release or publish a version.
argument-hint: '[version or patch|minor|major]'
---

# Release hamburger-react

Talk to the user in their language. Write the release notes and all GitHub
comments in English.

A published version can't be replaced. Stop and report as soon as a step fails,
and never move a tag, republish or skip a check to get past a failure.

## 1. Check the starting point

- The working tree is clean, and `master` is equal to `origin/master`.
- CI on the last commit of `master` has passed.
- Compare the last version on npm (`npm view hamburger-react version`) with the
  last tag and GitHub release. If one is missing, an earlier release wasn't
  finished: tell the user before you continue.

## 2. Review the changes

Read the actual diff since the last released tag, not only the commit messages:

- `git log <tag>..master` and the merged pull requests.
- `git diff <tag>..master -- src package.json README.md`.

Only changes that users of the package notice count for the version:

- **major**: a removed or renamed export or prop, a changed default, different
  markup or styles that can break a layout, a higher minimum version of React or
  Node.js, or a changed module format.
- **minor**: a new icon, prop or other feature that works without changes.
- **patch**: bug fixes and internal changes that end up in the package.

If only the website, tests or tooling have changed, advise against a release.
If a version in `package.json` is already higher than the one on npm, check that
it fits the changes and use it.

## 3. Write the release notes

Write full sentences for people who use the package, not a list of commits. Say
what changes for them and what they have to do. Leave out internal work.

- Start with one or two sentences that summarize the release.
- Then use only the sections that apply: `### Breaking changes` (each with the
  way to migrate), `### Improvements`, `### Bug fixes`, `### Documentation`.
- Refer to issues and pull requests with `#123`, and thank outside contributors
  by their GitHub login.
- Check every claim against the code. Measure sizes instead of guessing them.
- End with `**Full changelog**: https://github.com/cyntler/hamburger-react/compare/<last tag>...v<version>`.

## 4. Match issues

Go through all open issues (`gh issue list`) and read the ones that may be
related. Sort them into resolved, partly resolved and not resolved. An issue is
only resolved if the change covers what was asked, so reproduce bugs when that
is possible.

## 5. Ask for approval

Show the user the version with the reason for it, the complete release notes,
and the issues with the planned comments. Wait for a clear yes. This one approval
covers steps 6 to 9, but ask again if anything changes afterwards.

## 6. Prepare the version

Skip this step if `package.json` already has the right version.

1. On a `chore/release-<version>` branch, run
   `npm version <version> --no-git-tag-version`.
2. If breaking changes or the size require it, update the migration guide and
   the size in `README.md`, `package.json` and `docs`.
3. Commit as `chore: release <version>`, open a pull request, wait for CI and
   merge it with a merge commit.

## 7. Publish to npm

1. Wait until CI on `master` has passed.
2. Create an annotated tag on `master` and push only that tag:
   `git tag -a v<version> -m <version>` and `git push origin v<version>`.
3. The tag starts `.github/workflows/release.yml`, which tests the package and
   stages it on npm. Follow the run until it has finished.
4. Ask the user to approve the staged version on npmjs.com. This needs their
   two-factor authentication, so never try to do it for them.
5. Wait until `npm view hamburger-react version` returns the new version. Install
   it in a new temporary directory and check that an icon renders.

## 8. Create the GitHub release

Only after the version is on npm:
`gh release create v<version> --verify-tag --title v<version> --notes-file <file>`.

Then check that https://hamburger-react.netlify.app shows the new version.

## 9. Follow up on issues

- Resolved: comment how it was solved and in which version, then close it as
  completed.
- Partly resolved: comment what works now and what doesn't. Keep it open.
- Don't comment on the other issues.

Finish with a short summary that has links to npm, the release and the issues.
