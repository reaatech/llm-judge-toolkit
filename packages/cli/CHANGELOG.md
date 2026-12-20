# @reaatech/llm-judge-cli

## 0.2.0

### Minor Changes

- [#120](https://github.com/reaatech/llm-judge-toolkit/pull/120) [`ee034f0`](https://github.com/reaatech/llm-judge-toolkit/commit/ee034f008846042a7592702f145c261f838d01fb) Thanks [@reaatech](https://github.com/reaatech)! - Modernize the judge toolkit toolchain and dependencies. Add secure CI, OIDC provenance publishing, GitHub Packages mirroring, strict audits, and packed-package verification.

### Patch Changes

- Updated dependencies [[`ee034f0`](https://github.com/reaatech/llm-judge-toolkit/commit/ee034f008846042a7592702f145c261f838d01fb)]:
  - @reaatech/llm-judge-cache@0.2.0
  - @reaatech/llm-judge-calibration@0.2.0
  - @reaatech/llm-judge-engine@0.2.0
  - @reaatech/llm-judge-infra@0.2.0
  - @reaatech/llm-judge-providers@0.2.0
  - @reaatech/llm-judge-templates@0.2.0
  - @reaatech/llm-judge-types@0.2.0

## 0.1.1

### Patch Changes

- [`7ec31c9`](https://github.com/reaatech/llm-judge-toolkit/commit/7ec31c9115cf3d42e8a024cac2572b5dd51762e5) Thanks [@reaatech](https://github.com/reaatech)! - - **@reaatech/llm-judge-bias** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)) plus dev-tooling updates (Biome 2.4, TypeScript 6.0, Vitest coverage 4.1) and the import-order formatting changes they drove.
  - **@reaatech/llm-judge-cache** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)) and dev-tooling rollups (TypeScript 6.0, Biome 2.4, @types/node 25.9, Vitest coverage 4.1).
  - **@reaatech/llm-judge-calibration** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)), a runtime zod 3.25 → 4.4 upgrade, and dev-tooling rollups (TypeScript 6.0, Biome 2.4, @types/node 25.9).
  - **@reaatech/llm-judge-cli** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)) and dev-tooling rollups (TypeScript 6.0, Biome 2.4, @types/node 25.9, Vitest coverage 4.1).
  - **@reaatech/llm-judge-consensus** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)) and dev-tooling rollups (TypeScript 6.0, Biome 2.4, Vitest coverage 4.1).
  - **@reaatech/llm-judge-engine** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)) and dev-tooling rollups (TypeScript 6.0, Biome 2.4, @types/node 25.9, Vitest coverage 4.1).
  - **@reaatech/llm-judge-infra** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)), a runtime pino 9.14 → 10.3 upgrade, and dev-tooling rollups (TypeScript 6.0, Biome 2.4, @types/node 25.9).
  - **@reaatech/llm-judge-providers** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)), peer/dev-dep rollups for @anthropic-ai/sdk and openai, and dev-tooling updates (TypeScript 6.0, Biome 2.4, @types/node 25.9).
  - **@reaatech/llm-judge-templates** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)) and dev-tooling rollups (TypeScript 6.0, Biome 2.4, Vitest coverage 4.1).
  - **@reaatech/llm-judge-types** (patch): Includes the security-audit fix from PR [#38](https://github.com/reaatech/llm-judge-toolkit/issues/38) (closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)) and a runtime zod 3.25 → 4.4 upgrade that consumers of the exported zod schemas should pick up, plus dev-tooling rollups.

- [#38](https://github.com/reaatech/llm-judge-toolkit/pull/38) [`9073aa2`](https://github.com/reaatech/llm-judge-toolkit/commit/9073aa2b53528bb766bddb86aeb497becb010bcb) Thanks [@reaatech](https://github.com/reaatech)! - Fix: CI failing on main: All Checks Passed, Security Audit

  Closes [#37](https://github.com/reaatech/llm-judge-toolkit/issues/37)

- Updated dependencies [[`7ec31c9`](https://github.com/reaatech/llm-judge-toolkit/commit/7ec31c9115cf3d42e8a024cac2572b5dd51762e5), [`9073aa2`](https://github.com/reaatech/llm-judge-toolkit/commit/9073aa2b53528bb766bddb86aeb497becb010bcb)]:
  - @reaatech/llm-judge-cache@0.1.1
  - @reaatech/llm-judge-calibration@0.1.1
  - @reaatech/llm-judge-engine@0.1.1
  - @reaatech/llm-judge-infra@0.1.1
  - @reaatech/llm-judge-providers@0.1.1
  - @reaatech/llm-judge-templates@0.1.1
  - @reaatech/llm-judge-types@0.1.1
