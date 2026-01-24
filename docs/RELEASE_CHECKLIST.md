# Release Checklist (Trunk-Based)

> **Last Updated:** January 23, 2026  
> **Version:** 1.0.0  
> **Authors:** Platform Team

Use this checklist for every release. Keep it in the release PR description.

---

## 1. Pre-Release

- [ ] `main` is green (CI passing)
- [ ] Scope and target release window confirmed
- [ ] Feature flags added for risky changes
- [ ] Rollout plan and rollback plan prepared

## 2. Changeset

- [ ] Changeset added for each user-facing change
- [ ] Changeset summary is clear and scoped
- [ ] Only intended packages are listed

## 3. Version PR

- [ ] Version PR created by `release.yml`
- [ ] Versions and changelogs reviewed
- [ ] No unexpected dependency bumps
- [ ] Version PR approved and merged

## 4. Build and Publish

- [ ] Version PR merged on `main`
- [ ] Release workflow auto-triggered (approval required)
- [ ] Build succeeded (`turbo run build`)
- [ ] Git tags created
- [ ] Artifacts or deploys completed

## 5. Post-Release Verification

- [ ] Smoke tests completed
- [ ] Monitoring dashboards checked
- [ ] Alerts configured and quiet
- [ ] Stakeholders notified

## 6. Feature Flag Rollout

- [ ] Flags enabled for internal users
- [ ] Gradual rollout to production
- [ ] Rollback path verified

## 7. Release Branch (If Used)

- [ ] Branch name follows `release/<date>-<scope>`
- [ ] Branch merged back to `main`
- [ ] Branch deleted after release
