# Pipeline Automation Node Demo

A tiny Node.js application used to exercise the build workflow in the private
`pipeline-automation` repository.

## Branches and trigger

- `master` is the default branch.
- Merge application changes into `integration`. The configured GitHub push
  webhook forwards that event through the AWS relay to the private pipeline
  repository.

The private pipeline checks out the exact pushed commit, builds and tests the
app, and uploads `dist/` as a short-lived GitHub Actions artifact. It does not
deploy to AWS until the AWS and Artifactory integrations are configured.

## Run locally

```sh
npm ci
npm test
npm run build
```
