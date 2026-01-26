# Plan: Apply @bestaff/vitest-config across Vitest projects

**Generated**: Sun Jan 25 2026
**Estimated Complexity**: Medium

## Overview

Chuẩn hóa cấu hình Vitest cho tất cả apps/packages đang dùng Vitest bằng cách chuyển sang dùng `@bestaff/vitest-config` (base/react/node), đồng thời giữ nguyên các override đặc thù (coverage thresholds, include/exclude, poolOptions, setupFiles, alias/dedupe).

## Prerequisites

- `@bestaff/vitest-config` đã sẵn sàng dùng trong workspace.
- Xác định danh sách project đang dùng Vitest:
  - `apps/admin-portal`
  - `apps/members-web`
  - `apps/marketing-web`
  - `apps/strapi-cms`
  - `packages/ui`
  - `packages/logger`

## Sprint 1: Chuẩn hóa base config cho React apps

**Goal**: Di chuyển các React apps (Next.js + Vite) sang `@bestaff/vitest-config/react` với override cục bộ cần thiết.
**Demo/Validation**:

- Chạy `pnpm --filter <app> test:watch -- --run` (hoặc `vitest run`) cho từng app đã migrate.
- Đảm bảo coverage/reporters/setupFiles và include/exclude không thay đổi hành vi.

### Task 1.1: Admin portal -> react config

- **Location**: `apps/admin-portal/vitest.config.ts`, `apps/admin-portal/package.json`
- **Description**:
  - Thêm `@bestaff/vitest-config` vào `devDependencies` nếu chưa có.
  - Đổi sang `@bestaff/vitest-config/react` + `mergeConfig`.
  - Giữ nguyên `setupFiles`, `include`, `deps.optimizer`, `server.deps.inline`, `coverage` (thresholds hiện tại = 0), và alias/dedupe React nếu cần (ưu tiên dùng helper từ config package).
- **Dependencies**: None
- **Acceptance Criteria**:
  - Vitest config chỉ còn các override đặc thù, phần common lấy từ shared config.
- **Validation**:
  - `pnpm --filter admin-portal test:watch -- --run`

### Task 1.2: Members web -> react config

- **Location**: `apps/members-web/vitest.config.ts`, `apps/members-web/package.json`
- **Description**:
  - Migrate sang `@bestaff/vitest-config/react`.
  - Giữ `include` nhiều thư mục (`app`, `src`, `tests`), `coverage.all = false`, thresholds = 0, exclude Next.js entry files.
- **Dependencies**: Task 1.1 (pattern áp dụng thống nhất)
- **Acceptance Criteria**:
  - Config gọn, không thay đổi phạm vi test/coverage.
- **Validation**:
  - `pnpm --filter members-web test:watch -- --run`

### Task 1.3: Marketing web -> react config

- **Location**: `apps/marketing-web/vitest.config.ts`, `apps/marketing-web/package.json`
- **Description**: Tương tự Task 1.2.
- **Dependencies**: Task 1.2
- **Acceptance Criteria**: Tương tự Task 1.2.
- **Validation**:
  - `pnpm --filter marketing-web test:watch -- --run`

### Task 1.4: UI package -> react config

- **Location**: `packages/ui/vitest.config.ts`, `packages/ui/package.json`
- **Description**:
  - Migrate sang `@bestaff/vitest-config/react`.
  - Giữ `environmentOptions.url`, setupFiles, include/exclude, coverage.include/exclude, thresholds 80.
  - Dùng helper alias/dedupe React từ shared config thay cho thủ công nếu tương thích.
- **Dependencies**: Task 1.1
- **Acceptance Criteria**:
  - Coverage scope và thresholds giữ nguyên.
- **Validation**:
  - `pnpm --filter @bestaff/ui test:watch -- --run`

## Sprint 2: Chuẩn hóa base config cho Node apps/packages

**Goal**: Di chuyển các Node-based project sang `@bestaff/vitest-config/node`.
**Demo/Validation**:

- Chạy test cho từng package đã migrate.

### Task 2.1: Logger package -> node config

- **Location**: `packages/logger/vitest.config.mts`, `packages/logger/package.json`
- **Description**:
  - Migrate sang `@bestaff/vitest-config/node`.
  - Giữ `poolOptions.threads.singleThread`, setupFiles, include/exclude, coverage thresholds = 88.
- **Dependencies**: None
- **Acceptance Criteria**:
  - Vitest config rút gọn, hành vi test/coverage giữ nguyên.
- **Validation**:
  - `pnpm --filter @bestaff/logger test`

### Task 2.2: Strapi CMS -> node config

- **Location**: `apps/strapi-cms/vitest.config.ts`, `apps/strapi-cms/package.json`
- **Description**:
  - Migrate sang `@bestaff/vitest-config/node`.
  - Giữ `include/exclude`, coverage include/exclude và thresholds 80.
- **Dependencies**: Task 2.1
- **Acceptance Criteria**:
  - Config gọn và hành vi giữ nguyên.
- **Validation**:
  - `pnpm --filter strapi-cms test:watch -- --run`

## Sprint 3: Chuẩn hóa docs và đảm bảo đồng bộ

**Goal**: Đảm bảo hướng dẫn và usage thống nhất, giảm drift giữa các project.
**Demo/Validation**:

- Đọc lại README ở `configs/vitest-config/README.md` đảm bảo usage khớp với thực tế.

### Task 3.1: Update README nếu phát sinh khác biệt

- **Location**: `configs/vitest-config/README.md`
- **Description**:
  - Nếu cần, bổ sung ví dụ cho Next.js apps (include nhiều thư mục, coverage.all=false).
  - Cập nhật nếu API helper alias/dedupe có thay đổi khi migrate.
- **Dependencies**: Sprint 1, Sprint 2
- **Acceptance Criteria**:
  - README phản ánh đúng cách dùng trong repo.
- **Validation**:
  - Manual review

## Testing Strategy

- Chạy `vitest run`/`test:watch -- --run` theo từng project migrate.
- Ưu tiên smoke test: 1-2 suites tiêu biểu cho mỗi app/package.

## Potential Risks & Gotchas

- React alias/dedupe: nếu `@bestaff/vitest-config/react` không expose helper phù hợp, cần giữ alias hiện tại hoặc bổ sung trong shared config.
- Coverage thresholds: một số apps đang dùng 0% (legacy). Cần override để tránh fail build.
- Next.js path include/exclude: giữ nguyên patterns để tránh tăng thời gian chạy test.
- `.mts` config (logger) cần import đúng ESM từ shared config.

## Rollback Plan

- Revert từng `vitest.config.*` về bản cũ theo git.
- Xóa dependency `@bestaff/vitest-config` khỏi package.json nếu cần.
