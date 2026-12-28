# Publishing to npm

Merging the "Version Packages" pull request publishes to npm, because the repository variable `PUBLISH_PACKAGES` is `true`. A published version can't be reused, so every release needs Alfredo's OK first.

The release workflow uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers): npm recognises the workflow by its GitHub identity, and no npm token is stored.

## Before the first release that uses it

npm drops a new trusted publisher that has not published within 2 days. So link the packages only when a release is ready to go out, and make sure that release includes all six.

For each of `core`, `react`, `tokens`, `motion`, `theme` and `docs-kit`, open the package's Settings on npmjs.com and add a trusted publisher. The fields are case-sensitive, and npm doesn't check them when you save.

| Field | Value |
|---|---|
| Publisher | GitHub Actions |
| Organization or user | `alfremiranda` |
| Repository | `kindling` |
| Workflow filename | `release.yml` |
| Environment name | leave empty |
| Allowed actions | `npm publish` |

Then merge "Version Packages" and check that all six new versions install. New versions can take about 10 minutes to appear.

## After that release

1. In each package's Settings, under Publishing access, choose "Require two-factor authentication and disallow tokens".
2. Delete the `NPM_TOKEN` secret in GitHub and revoke the token on npm.

A brand-new package has to exist on npm before it can have a trusted publisher.
