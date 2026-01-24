# CI/CD Pipeline Overview

This document describes the end-to-end CI/CD flow for the Bestaff monorepo.

## Mermaid Flow

```mermaid
flowchart TD
  subgraph CI["CI - ci.yml"]
    A["Push/PR to main"] --> S["Security Checks"]
    S --> L["Lint"]
    S --> TC["Type Check"]
    L --> B["Build Packages"]
    TC --> B
    B --> T["Run Tests + Coverage"]
  end

  subgraph Release["Release - release.yml"]
    T --> R["CI Completed on main"]
    R --> D{Detect}
    D -->|changesets present| V["Create Version PR"]
    D -->|release commit| P["Publish Packages (prod approval)"]
  end

  subgraph Deploy["Manual Deploy - deploy-web.yml"]
    M["workflow_dispatch"] --> M1{Select App}
    M1 --> MW["Build & Deploy marketing-web"]
    M1 --> MA["Build & Deploy admin-portal"]
    M1 --> MM["Build & Deploy members-web"]
    M1 --> MS["Build only strapi-cms"]
  end

  subgraph E2E["E2E Monitoring - e2e-monitoring.yml"]
    C["Schedule / Manual"] --> E["Matrix E2E Tests"]
    E --> AR["Artifacts + Report"]
    AR --> I["Create Issue on Fail (schedule)"]
  end

  subgraph Security["Security Gates"]
    Q["CodeQL Analysis"]
    TR["Trivy FS + Image Scan"]
    DB["Dependabot Updates"]
  end

  A --> Q
  A --> TR
  DB --> A
```
