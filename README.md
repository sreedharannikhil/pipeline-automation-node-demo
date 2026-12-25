# Pipeline Automation Node Demo

A tiny Node.js application used to exercise the reusable build workflow in the
private `pipeline-automation` repository.

## Branches and trigger

- `master` is the default branch.
- Merge application changes into `integration` to trigger the development
  workflow.
- The caller can also be started by a GitHub `repository_dispatch` event of
  type `node-dev-build`; set `client_payload.ref` to the application ref to
  build.

The workflow builds and tests the app and uploads `dist/` as a short-lived
GitHub Actions artifact. It does not deploy to AWS until the AWS and
Artifactory integrations are configured.

## Run locally

```sh
npm ci
npm test
npm run build
```
