# Specification: shadcn/ui Registry for External Distribution

> **Status:** 📋 Planned (Not Implemented)  
> **Priority:** Low  
> **Target Date:** TBD (when external distribution is needed)  
> **Prerequisite:** External distribution requirement confirmed

---

## 1. Overview

### 1.1. Purpose

This specification describes how to implement a **hybrid approach** where:

- Internal monorepo apps continue using `@bestaff/ui` as workspace dependency
- External consumers can install components via custom shadcn/ui registry

### 1.2. Goals

✅ **Enable external distribution** of UI components  
✅ **Maintain monorepo benefits** for internal apps  
✅ **Zero impact** on current workflow  
✅ **Secure and controlled** distribution

### 1.3. Non-Goals

❌ Migrating internal apps to use Registry  
❌ Replacing workspace dependencies  
❌ Creating a public component marketplace

---

## 2. Business Requirements

### 2.1. Trigger Conditions

Implement Registry **ONLY** when one or more conditions are met:

#### Condition 1: Open Source Initiative

```
Requirement: Make @bestaff/ui available as open source
Timeline: TBD
Stakeholder: Engineering Leadership
```

#### Condition 2: Partner Integrations

```
Requirement: External partners need UI components
Timeline: TBD
Stakeholder: Business Development
```

#### Condition 3: Client White-Label Products

```
Requirement: Clients customize bestaff UI for their brand
Timeline: TBD
Stakeholder: Product Team
```

#### Condition 4: Multi-Team Organization

```
Requirement: Acquired teams in separate repos need components
Timeline: TBD
Stakeholder: Engineering Leadership
```

### 2.2. Success Metrics

| Metric                 | Target              | Measurement            |
| ---------------------- | ------------------- | ---------------------- |
| External Downloads     | 100+ installs/month | Registry analytics     |
| Component Quality      | 0 critical bugs     | Issue tracking         |
| Documentation Coverage | 100% of components  | Automated checks       |
| Security Incidents     | 0 incidents         | Security scanning      |
| Internal Impact        | 0 disruptions       | Internal team feedback |

---

## 3. Architecture Design

### 3.1. Hybrid Architecture

```mermaid
graph TB
    subgraph "Monorepo (Internal)"
        A[packages/ui] -->|workspace:*| B[apps/admin-portal]
        A -->|workspace:*| C[apps/marketing-web]
        A -->|builds to| D[packages/ui/dist]
    end

    subgraph "Registry (External)"
        E[packages/registry] -->|builds from| A
        E -->|generates| F[public/r/*.json]
        F -->|deployed to| G[CDN/Vercel]
    end

    subgraph "External Consumers"
        G -->|npx shadcn add| H[Partner Projects]
        G -->|npx shadcn add| I[Client Apps]
    end

    style A fill:#d4edda
    style E fill:#fff3cd
    style G fill:#cce5ff
```

### 3.2. Directory Structure

```
bestaff-monorepo/
├── packages/
│   ├── ui/                          # Source of truth (unchanged)
│   │   ├── src/
│   │   │   ├── components/          # 48 components
│   │   │   ├── hooks/               # 11 hooks
│   │   │   └── lib/
│   │   ├── dist/                    # Built for internal use
│   │   └── package.json
│   │
│   └── registry/                    # NEW: Registry builder
│       ├── src/
│       │   ├── build.ts             # Build registry JSON
│       │   ├── schemas/             # Validation schemas
│       │   └── templates/           # Component templates
│       ├── public/
│       │   └── r/                   # Generated registry
│       │       ├── registry.json    # Index
│       │       ├── button.json      # Component 1
│       │       └── ...              # 48+ components
│       ├── scripts/
│       │   ├── build-registry.ts    # Build automation
│       │   ├── deploy.ts            # Deploy to CDN
│       │   └── validate.ts          # Validation
│       └── package.json
│
├── apps/                            # UNCHANGED: Still use workspace:*
│   ├── admin-portal/
│   └── marketing-web/
│
└── turbo.json                       # Add registry build task
```

### 3.3. Build Pipeline

```mermaid
graph LR
    A[Edit Component] --> B{Where?}

    B -->|packages/ui| C[Turbo Build UI]
    C --> D[Internal Apps Updated]
    C --> E[Trigger Registry Build]

    E --> F[Extract Metadata]
    F --> G[Generate JSON]
    G --> H[Sign Content]
    H --> I[Deploy to CDN]

    style D fill:#d4edda
    style I fill:#cce5ff
```

---

## 4. Implementation Plan

### Phase 1: Infrastructure Setup (Week 1-2)

#### Step 1.1: Create Registry Package

```bash
cd packages/
mkdir registry
cd registry
pnpm init
```

**packages/registry/package.json:**

```json
{
  "name": "@bestaff/registry",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsx src/build.ts",
    "validate": "tsx scripts/validate.ts",
    "deploy": "tsx scripts/deploy.ts",
    "dev": "tsx watch src/build.ts"
  },
  "dependencies": {
    "@bestaff/ui": "workspace:*",
    "zod": "^3.22.4",
    "gray-matter": "^4.0.3",
    "prettier": "^3.1.0"
  },
  "devDependencies": {
    "tsx": "^4.7.0",
    "typescript": "^5.3.3"
  }
}
```

#### Step 1.2: Build Script

**packages/registry/src/build.ts:**

```typescript
import fs from 'fs/promises';
import path from 'path';
import { z } from 'zod';

// Schema for registry item
const RegistryItemSchema = z.object({
  name: z.string(),
  type: z.enum(['registry:component', 'registry:hook', 'registry:lib']),
  title: z.string(),
  description: z.string(),
  files: z.array(
    z.object({
      path: z.string(),
      type: z.string(),
      content: z.string(),
    }),
  ),
  dependencies: z.array(z.string()).optional(),
  registryDependencies: z.array(z.string()).optional(),
  version: z.string(),
});

type RegistryItem = z.infer<typeof RegistryItemSchema>;

async function buildRegistry() {
  console.log('🏗️  Building registry...');

  const componentsDir = path.join(__dirname, '../../ui/src/components');
  const outputDir = path.join(__dirname, '../public/r');

  // Ensure output directory exists
  await fs.mkdir(outputDir, { recursive: true });

  // Read all component files
  const components = await fs.readdir(componentsDir);
  const items: RegistryItem[] = [];

  for (const componentFile of components) {
    if (!componentFile.endsWith('.tsx')) continue;

    const componentName = componentFile.replace('.tsx', '');
    const componentPath = path.join(componentsDir, componentFile);
    const content = await fs.readFile(componentPath, 'utf-8');

    // Extract metadata (frontmatter or JSDoc)
    const metadata = extractMetadata(content);

    // Extract dependencies
    const npmDeps = extractNpmDependencies(content);
    const registryDeps = extractRegistryDependencies(content);

    const item: RegistryItem = {
      name: componentName,
      type: 'registry:component',
      title: metadata.title || componentName,
      description: metadata.description || `${componentName} component`,
      files: [
        {
          path: `components/${componentFile}`,
          type: 'registry:component',
          content: content,
        },
      ],
      dependencies: npmDeps.length > 0 ? npmDeps : undefined,
      registryDependencies: registryDeps.length > 0 ? registryDeps : undefined,
      version: '1.0.0',
    };

    // Validate
    RegistryItemSchema.parse(item);

    // Write individual component JSON
    await fs.writeFile(
      path.join(outputDir, `${componentName}.json`),
      JSON.stringify(item, null, 2),
    );

    items.push(item);
    console.log(`✅ Built ${componentName}`);
  }

  // Build index
  const index = {
    name: 'bestaff-registry',
    homepage: 'https://ui.bestaff.com',
    version: '1.0.0',
    items: items.map((item) => ({
      name: item.name,
      type: item.type,
    })),
  };

  await fs.writeFile(
    path.join(outputDir, 'registry.json'),
    JSON.stringify(index, null, 2),
  );

  console.log(`\n✨ Registry built successfully!`);
  console.log(`📦 ${items.length} components`);
  console.log(`📁 Output: ${outputDir}`);
}

function extractMetadata(content: string) {
  // Extract JSDoc comments or frontmatter
  const titleMatch = content.match(/@title\s+(.+)/);
  const descMatch = content.match(/@description\s+(.+)/);

  return {
    title: titleMatch?.[1],
    description: descMatch?.[1],
  };
}

function extractNpmDependencies(content: string): string[] {
  const imports = content.matchAll(/import .+ from ['"]([^'"]+)['"]/g);
  const deps = new Set<string>();

  for (const [, importPath] of imports) {
    // Only external packages (not relative imports)
    if (!importPath.startsWith('.') && !importPath.startsWith('@bestaff/')) {
      deps.add(importPath);
    }
  }

  return Array.from(deps);
}

function extractRegistryDependencies(content: string): string[] {
  const imports = content.matchAll(
    /import .+ from ['"]@bestaff\/ui\/components\/([^'"]+)['"]/g,
  );
  const deps = new Set<string>();

  for (const [, componentName] of imports) {
    deps.add(componentName);
  }

  return Array.from(deps);
}

// Run build
buildRegistry().catch(console.error);
```

#### Step 1.3: Deployment Script

**packages/registry/scripts/deploy.ts:**

```typescript
import { execSync } from 'child_process';
import fs from 'fs/promises';
import path from 'path';

async function deploy() {
  console.log('🚀 Deploying registry...');

  const publicDir = path.join(__dirname, '../public');

  // Verify build exists
  try {
    await fs.access(path.join(publicDir, 'r/registry.json'));
  } catch {
    console.error('❌ Registry not built. Run `pnpm build` first.');
    process.exit(1);
  }

  // Deploy to Vercel (or your preferred platform)
  try {
    execSync('vercel deploy --prod', {
      cwd: publicDir,
      stdio: 'inherit',
    });

    console.log('✅ Registry deployed successfully!');
    console.log('🌐 URL: https://ui.bestaff.com');
  } catch (error) {
    console.error('❌ Deployment failed:', error);
    process.exit(1);
  }
}

deploy().catch(console.error);
```

### Phase 2: Security Implementation (Week 2)

#### Step 2.1: Content Signing

**packages/registry/src/sign.ts:**

```typescript
import crypto from 'crypto';
import fs from 'fs/promises';

export async function signContent(
  content: string,
  privateKey: string,
): Promise<string> {
  const sign = crypto.createSign('SHA256');
  sign.update(content);
  sign.end();

  return sign.sign(privateKey, 'hex');
}

export async function verifySignature(
  content: string,
  signature: string,
  publicKey: string,
): Promise<boolean> {
  const verify = crypto.createVerify('SHA256');
  verify.update(content);
  verify.end();

  return verify.verify(publicKey, signature, 'hex');
}

// Add signature to registry item
export async function signRegistryItem(item: any) {
  const privateKey = await fs.readFile(
    process.env.REGISTRY_PRIVATE_KEY_PATH!,
    'utf-8',
  );

  const content = JSON.stringify(item);
  const signature = await signContent(content, privateKey);

  return {
    ...item,
    signature,
    signedAt: new Date().toISOString(),
  };
}
```

#### Step 2.2: Validation Schema

**packages/registry/src/schemas/registry-item.ts:**

```typescript
import { z } from 'zod';

export const RegistryItemSchema = z
  .object({
    name: z.string().regex(/^[a-z-]+$/, 'Component name must be kebab-case'),
    type: z.enum(['registry:component', 'registry:hook', 'registry:lib']),
    title: z.string().min(1),
    description: z.string().min(10),
    version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Must be semver'),

    files: z
      .array(
        z.object({
          path: z.string(),
          type: z.string(),
          content: z.string().min(1),
        }),
      )
      .min(1),

    dependencies: z.array(z.string()).optional(),
    registryDependencies: z.array(z.string()).optional(),

    // Security fields
    signature: z.string().optional(),
    signedAt: z.string().datetime().optional(),

    // Metadata
    author: z.string().default('Bestaff Team'),
    license: z.string().default('MIT'),
    tags: z.array(z.string()).optional(),
  })
  .strict();

// Validate that dependencies are whitelisted
const ALLOWED_DEPENDENCIES = [
  '@radix-ui/react-*',
  'class-variance-authority',
  'clsx',
  'tailwind-merge',
  'lucide-react',
  // Add more as needed
];

export function validateDependencies(deps: string[]): void {
  for (const dep of deps) {
    const isAllowed = ALLOWED_DEPENDENCIES.some((pattern) => {
      if (pattern.endsWith('*')) {
        return dep.startsWith(pattern.slice(0, -1));
      }
      return dep === pattern;
    });

    if (!isAllowed) {
      throw new Error(`Dependency "${dep}" is not whitelisted`);
    }
  }
}
```

### Phase 3: CI/CD Integration (Week 3)

#### Step 3.1: GitHub Actions Workflow

**.github/workflows/registry-deploy.yml:**

```yaml
name: Deploy Registry

on:
  push:
    branches: [main]
    paths:
      - 'packages/ui/src/**'
      - 'packages/registry/**'
  workflow_dispatch:

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build UI package
        run: pnpm --filter @bestaff/ui build

      - name: Build Registry
        run: pnpm --filter @bestaff/registry build
        env:
          REGISTRY_PRIVATE_KEY_PATH: ${{ secrets.REGISTRY_PRIVATE_KEY_PATH }}

      - name: Validate Registry
        run: pnpm --filter @bestaff/registry validate

      - name: Deploy to Vercel
        run: pnpm --filter @bestaff/registry deploy
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
          VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
          VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}

      - name: Notify Deployment
        if: success()
        run: |
          echo "✅ Registry deployed to https://ui.bestaff.com"
```

#### Step 3.2: Turbo Configuration

**turbo.json:**

```json
{
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", "public/**"]
    },

    "build:registry": {
      "dependsOn": ["@bestaff/ui#build"],
      "inputs": ["packages/ui/src/**", "packages/registry/src/**"],
      "outputs": ["packages/registry/public/**"],
      "cache": true
    }
  }
}
```

---

## 5. Best Practices

### 5.1. Component Documentation

Each component should have comprehensive documentation:

````typescript
/**
 * @title Button
 * @description Displays a button or a component that looks like a button.
 * @category Form Controls
 * @tags button, form, action
 * @example
 * ```tsx
 * <Button variant="default" size="lg">
 *   Click me
 * </Button>
 * ```
 * @see https://ui.bestaff.com/docs/components/button
 */
export function Button({ ... }: ButtonProps) {
  // Implementation
}
````

### 5.2. Versioning Strategy

**Semantic Versioning for Components:**

```
Major.Minor.Patch
 │     │     └─ Bug fixes
 │     └─────── New features (backwards compatible)
 └─────────────── Breaking changes
```

**Examples:**

- `1.0.0` → Initial release
- `1.1.0` → Add new `loading` prop
- `1.1.1` → Fix accessibility issue
- `2.0.0` → Remove deprecated `color` prop

**Component Changelog:**

```markdown
# Button Changelog

## [2.0.0] - 2026-02-01

### Breaking Changes

- Removed deprecated `color` prop (use `variant` instead)

### Added

- New `loading` state with spinner

## [1.1.0] - 2026-01-15

### Added

- `asChild` prop for composition pattern
```

### 5.3. Backward Compatibility

**Deprecation Process:**

```typescript
/**
 * @deprecated Use `variant` prop instead. Will be removed in v2.0.0
 */
export interface ButtonProps {
  /** @deprecated */
  color?: 'primary' | 'secondary';

  variant?: 'default' | 'destructive' | 'outline';
}

export function Button({ color, variant, ...props }: ButtonProps) {
  // Show deprecation warning
  if (color && process.env.NODE_ENV === 'development') {
    console.warn(
      `[Button] The 'color' prop is deprecated. Use 'variant' instead. ` +
        `This will be removed in v2.0.0`,
    );
  }

  // Map old prop to new prop
  const resolvedVariant = variant || mapColorToVariant(color);

  // ...
}
```

### 5.4. Testing Requirements

**Test Coverage Targets:**

- Unit tests: 90%+ coverage
- Integration tests: All major workflows
- Visual regression: All variants
- Accessibility: 100% WCAG AA compliance

**Example Test:**

```typescript
// packages/registry/tests/button.test.ts
import { Button } from '../public/r/button.json';
import { render, screen } from '@testing-library/react';

// Load from registry

describe('Registry: Button Component', () => {
  it('should match registry definition', async () => {
    const registryItem = await fetchRegistryItem('button');

    expect(registryItem.name).toBe('button');
    expect(registryItem.files).toHaveLength(1);
    expect(registryItem.dependencies).toContain('@radix-ui/react-slot');
  });

  it('should have valid TypeScript', async () => {
    const registryItem = await fetchRegistryItem('button');
    const code = registryItem.files[0].content;

    // Verify TypeScript compiles
    const result = await compileTypeScript(code);
    expect(result.errors).toHaveLength(0);
  });

  it('should have no security vulnerabilities', async () => {
    const registryItem = await fetchRegistryItem('button');

    // Check for known vulnerabilities
    const vulns = await scanForVulnerabilities(registryItem);
    expect(vulns).toHaveLength(0);
  });
});
```

### 5.5. Documentation Standards

**Registry Documentation Site Structure:**

```
docs/
├── getting-started/
│   ├── installation.md
│   ├── configuration.md
│   └── first-component.md
│
├── components/
│   ├── button.md
│   ├── card.md
│   └── ... (48 components)
│
├── hooks/
│   ├── use-theme.md
│   └── ... (11 hooks)
│
├── guides/
│   ├── theming.md
│   ├── customization.md
│   ├── accessibility.md
│   └── migration.md
│
└── api/
    ├── registry-spec.md
    └── cli-commands.md
```

**Component Documentation Template:**

````markdown
# Button

Displays a button or a component that looks like a button.

## Installation

```bash
npx shadcn add @bestaff/button
```
````

## Usage

```tsx
import { Button } from '@/components/ui/button';

export function Example() {
  return <Button variant="default">Click me</Button>;
}
```

## Props

| Prop      | Type                                | Default     | Description           |
| --------- | ----------------------------------- | ----------- | --------------------- |
| `variant` | `'default' \| 'destructive' \| ...` | `'default'` | Button style variant  |
| `size`    | `'sm' \| 'default' \| 'lg'`         | `'default'` | Button size           |
| `asChild` | `boolean`                           | `false`     | Composition with Slot |

## Variants

### Default

Lorem ipsum...

### Destructive

Lorem ipsum...

## Accessibility

- Fully keyboard navigable
- ARIA labels supported
- Focus visible indicators

## Dependencies

- `@radix-ui/react-slot`
- `class-variance-authority`

## Version History

- `1.0.0` - Initial release

````

---

## 6. Security

### 6.1. Security Checklist

**Before Deploying Registry:**

- [ ] Enable content signing with GPG keys
- [ ] Implement dependency whitelist
- [ ] Setup automated security scanning
- [ ] Add rate limiting on registry endpoint
- [ ] Enable HTTPS only
- [ ] Implement access logs and monitoring
- [ ] Setup incident response plan
- [ ] Regular security audits (quarterly)

### 6.2. Dependency Whitelist

**packages/registry/src/security/whitelist.ts:**
```typescript
export const ALLOWED_NPM_PACKAGES = [
  // Radix UI primitives
  '@radix-ui/react-accordion',
  '@radix-ui/react-alert-dialog',
  '@radix-ui/react-dialog',
  // ... complete list

  // Utility libraries
  'class-variance-authority',
  'clsx',
  'tailwind-merge',

  // Icons
  'lucide-react',

  // Form libraries
  'react-hook-form',

  // Date/Time
  'date-fns',
  'react-day-picker',
];

export const BLOCKED_PATTERNS = [
  /^.*crypto.*$/i,  // No crypto mining
  /^.*bitcoin.*$/i,
  /^eval$/,         // No eval
  /^exec$/,         // No shell execution
];

export function isAllowedDependency(dep: string): boolean {
  // Check blocklist first
  if (BLOCKED_PATTERNS.some(pattern => pattern.test(dep))) {
    return false;
  }

  // Check allowlist
  return ALLOWED_NPM_PACKAGES.includes(dep) ||
         ALLOWED_NPM_PACKAGES.some(allowed =>
           allowed.endsWith('*') && dep.startsWith(allowed.slice(0, -1))
         );
}
````

### 6.3. Automated Security Scanning

**packages/registry/scripts/security-scan.ts:**

```typescript
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function securityScan() {
  console.log('🔒 Running security scan...');

  // 1. npm audit
  console.log('\n1️⃣ Running npm audit...');
  try {
    await execAsync('pnpm audit --audit-level=high');
    console.log('✅ No high/critical vulnerabilities');
  } catch (error) {
    console.error('❌ Vulnerabilities found');
    throw error;
  }

  // 2. Check for secrets
  console.log('\n2️⃣ Scanning for secrets...');
  try {
    await execAsync('gitleaks detect --no-git');
    console.log('✅ No secrets detected');
  } catch (error) {
    console.error('❌ Secrets found');
    throw error;
  }

  // 3. Validate all registry items
  console.log('\n3️⃣ Validating registry items...');
  const items = await loadAllRegistryItems();

  for (const item of items) {
    // Check dependencies
    if (item.dependencies) {
      for (const dep of item.dependencies) {
        if (!isAllowedDependency(dep)) {
          throw new Error(`Unauthorized dependency: ${dep} in ${item.name}`);
        }
      }
    }

    // Check for malicious code patterns
    for (const file of item.files) {
      if (containsMaliciousPattern(file.content)) {
        throw new Error(`Malicious pattern detected in ${item.name}`);
      }
    }
  }

  console.log('✅ All registry items validated');
  console.log('\n✨ Security scan passed!');
}

function containsMaliciousPattern(code: string): boolean {
  const maliciousPatterns = [
    /eval\s*\(/, // eval()
    /Function\s*\(/, // new Function()
    /document\.write/, // document.write
    /innerHTML\s*=/, // innerHTML injection
    /dangerouslySetInnerHTML/, // React XSS
    /fetch\s*\([^)]*http(?!s)/, // Non-HTTPS fetch
  ];

  return maliciousPatterns.some((pattern) => pattern.test(code));
}
```

---

## 7. Testing Strategy

### 7.1. Registry Build Tests

```typescript
// packages/registry/tests/build.test.ts
describe('Registry Build', () => {
  it('should build all 48 components', async () => {
    await buildRegistry();

    const registryIndex = await loadRegistry();
    expect(registryIndex.items).toHaveLength(48);
  });

  it('should validate all registry items', async () => {
    const items = await loadAllRegistryItems();

    for (const item of items) {
      expect(() => RegistryItemSchema.parse(item)).not.toThrow();
    }
  });

  it('should include all dependencies', async () => {
    const button = await loadRegistryItem('button');

    expect(button.dependencies).toContain('@radix-ui/react-slot');
    expect(button.registryDependencies).not.toBeDefined();
  });

  it('should sign all components', async () => {
    const items = await loadAllRegistryItems();

    for (const item of items) {
      expect(item.signature).toBeDefined();
      expect(item.signedAt).toBeDefined();

      // Verify signature
      const isValid = await verifySignature(
        JSON.stringify(item),
        item.signature,
        PUBLIC_KEY,
      );
      expect(isValid).toBe(true);
    }
  });
});
```

### 7.2. Integration Tests

```typescript
// packages/registry/tests/integration.test.ts
describe('Registry Integration', () => {
  it('should allow external installation', async () => {
    // Simulate external user
    const tempDir = await createTempProject();

    // Install component
    await exec(`npx shadcn add @bestaff/button`, { cwd: tempDir });

    // Verify files created
    const buttonPath = path.join(tempDir, 'components/ui/button.tsx');
    expect(await fileExists(buttonPath)).toBe(true);

    // Verify dependencies installed
    const pkg = await readPackageJson(tempDir);
    expect(pkg.dependencies).toHaveProperty('@radix-ui/react-slot');
  });

  it('should not affect internal monorepo', async () => {
    // Build registry
    await buildRegistry();

    // Verify internal apps still work
    const portalPkg = await readPackageJson('apps/admin-portal');
    expect(portalPkg.dependencies['@bestaff/ui']).toBe('workspace:*');

    // Build should still work
    await exec('pnpm --filter @bestaff/admin-portal build');
  });
});
```

---

## 8. Maintenance

### 8.1. Regular Tasks

**Weekly:**

- [ ] Review registry analytics
- [ ] Check for external issues/feedback
- [ ] Update changelog

**Monthly:**

- [ ] Security audit
- [ ] Dependency updates
- [ ] Performance review
- [ ] Documentation updates

**Quarterly:**

- [ ] Major version planning
- [ ] Breaking changes review
- [ ] Community feedback session

### 8.2. Monitoring

**Metrics to Track:**

```typescript
// packages/registry/src/analytics.ts
export interface RegistryMetrics {
  downloads: {
    total: number;
    byComponent: Record<string, number>;
    byVersion: Record<string, number>;
  };

  errors: {
    buildFailures: number;
    installFailures: number;
    signatureVerificationFailures: number;
  };

  performance: {
    buildTime: number;
    deployTime: number;
    cdnLatency: number;
  };

  security: {
    scansPassed: number;
    vulnerabilitiesFound: number;
    blockedAttempts: number;
  };
}
```

**Alerting Rules:**

```yaml
# monitoring/alerts.yml
alerts:
  - name: High Error Rate
    condition: errors.installFailures > 10
    severity: high
    notify: engineering-team

  - name: Security Scan Failed
    condition: security.scansPassed == 0
    severity: critical
    notify: security-team

  - name: Build Time Degradation
    condition: performance.buildTime > 300s
    severity: medium
    notify: engineering-team
```

---

## 9. Migration Path

### 9.1. Rollout Plan

**Phase 1: Internal Testing (2 weeks)**

- Deploy registry to staging
- Test with sample external project
- Gather feedback from team

**Phase 2: Beta Release (4 weeks)**

- Deploy to production
- Invite 5-10 beta testers
- Monitor closely for issues
- Iterate based on feedback

**Phase 3: Public Release**

- Announce publicly
- Update documentation
- Marketing/blog post
- Community support

### 9.2. Rollback Plan

If issues arise:

```bash
# Emergency rollback
cd packages/registry
git revert <commit>
pnpm deploy

# Notify users
curl -X POST https://status.bestaff.com/api/incidents \
  -d "Registry temporarily unavailable. Use direct installation."
```

---

## 10. Success Criteria

### 10.1. Launch Criteria

Before public launch, verify:

- [ ] All 48 components available in registry
- [ ] 100% components have documentation
- [ ] Security scan passes
- [ ] All tests green (unit, integration, e2e)
- [ ] Performance benchmarks met (<2s build time)
- [ ] Rollback plan tested
- [ ] Support channels ready
- [ ] Legal review completed (licensing, terms)

### 10.2. Post-Launch Success Metrics

**Month 1:**

- 50+ external installations
- <2% error rate
- 0 security incidents

**Month 3:**

- 200+ external installations
- 90%+ user satisfaction
- Active community engagement

**Month 6:**

- 500+ external installations
- Community contributions
- Zero critical bugs

---

## 11. Appendix

### 11.1. Example External Usage

**User's Project:**

```bash
# Initialize shadcn/ui
npx shadcn@latest init

# Configure custom registry
# components.json
{
  "registries": {
    "bestaff": "https://ui.bestaff.com"
  }
}

# Install components
npx shadcn add @bestaff/button
npx shadcn add @bestaff/card
npx shadcn add @bestaff/dialog

# Use in app
import { Button } from '@/components/ui/button';

function App() {
  return <Button>Click me</Button>;
}
```

### 11.2. Resources

- [shadcn/ui Registry Docs](https://ui.shadcn.com/docs/registry)
- [Building Custom Registry Guide](https://ui.shadcn.com/docs/custom-registry)
- [Registry Security Best Practices](https://owasp.org/)
- [Semantic Versioning](https://semver.org/)

### 11.3. Contact

**Registry Maintainers:**

- Engineering Lead: Quang Pham
- Security Contact: quangpham@bestaffai.com
- Support: registry-support@bestaffai.com

**Incident Response:**

- Severity 1 (Critical): Immediate response
- Severity 2 (High): <4 hours
- Severity 3 (Medium): <24 hours

---

**Document Version:** 1.0.0  
**Last Updated:** 2026-01-23  
**Author:** Quang Pham  
**Status:** Planning (Not Implemented)
