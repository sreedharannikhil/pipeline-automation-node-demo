# Pipeline Automation Node Demo

A tiny Node.js application used to exercise the reusable build workflow in the
public `pipeline-automation` repository.

## Branches and trigger

- `master` is the default branch.
- Merge application changes into `integration` to trigger the caller workflow.
  It invokes the shared workflow from `pipeline-automation@master`.

The shared pipeline checks out the exact pushed commit, builds and tests the
app, and uploads `dist/` as a short-lived GitHub Actions artifact. It does not
deploy to AWS until the AWS and Artifactory integrations are configured.

## Run locally

```sh
npm ci
npm test
npm run build
```
