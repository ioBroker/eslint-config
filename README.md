# ESLint config for ioBroker projects

## Installation

Install the package via

```bash
npm i @iobroker/eslint-config --save-dev
```

## Getting started

Just extend this project in your lint config in your `eslint.config.mjs`.

```js
import config from '@iobroker/eslint-config';

export default [...config];
```

And create a `prettier.config.mjs` with the following content:

```js
import prettierConfig from '@iobroker/eslint-config/prettier.config.mjs';

export default prettierConfig;
```

Optionally, if you are using ESM modules, there is an additional config.
Your `eslint.config.mjs` would then look like this:

```js
import config, { esmConfig } from '@iobroker/eslint-config';

export default [...config, ...esmConfig];
```

## ReactJS project

To use this config in a ReactJS project, your `eslint.config.mjs` would then look like this:

```js
import config, { reactConfig } from '@iobroker/eslint-config';

export default [...config, ...reactConfig];
```

It is suggested to create separate `eslint.config.mjs` files for backend and for ReactJS.

The React rules come from [`@eslint-react/eslint-plugin`](https://eslint-react.xyz) (rule IDs `@eslint-react/*`) and
[`eslint-plugin-react-hooks`](https://www.npmjs.com/package/eslint-plugin-react-hooks) (rule IDs `react-hooks/*`).

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

-   (@GermanBluefox) BREAKING: ESLint 10 (`^10.4.0`) is required. ESLint 10 adds `no-unassigned-vars`, `no-useless-assignment` and `preserve-caught-error` to `eslint:recommended`
-   (@GermanBluefox) BREAKING: `eslint-plugin-react` (no ESLint 10 support) was replaced by `@eslint-react/eslint-plugin`. The rules of `plugin:react/recommended` were mapped to their `@eslint-react/*` equivalents, so `react/*` rule IDs in your config or in `eslint-disable` comments must be renamed
-   (@GermanBluefox) `eslint-plugin-import` (no released ESLint 10 support) was replaced by `eslint-plugin-import-x`. It is registered under the name `import`, so `import/no-duplicates` keeps its ID
-   (@GermanBluefox) `eslint-plugin-unicorn` was updated to 81 (requires Node.js `>=22.13`), `@eslint/js` to 10; `@eslint/eslintrc` is no longer a peer dependency

-   (@GermanBluefox) Updated the plugins to their newest versions that still support ESLint 9: `eslint-plugin-jsdoc` 65, `eslint-plugin-unicorn` 65, `typescript-eslint` 8.75, `eslint-config-prettier` 10.2, `globals` 17.15. The rule set is unchanged
-   (@GermanBluefox) Node.js 20 is no longer supported (`eslint-plugin-jsdoc` 64+ requires Node.js `^22.22.2 || >=24.15.0`)

### 2.3.4 (2026-05-07)

-   (@GermanBluefox) Some packages were updated to support TypeScript 6.0

### 2.2.0 (2025-09-20)

-   (@Apollon77/copilot) Adjust rules to allow splitting type and normal imports for the same module in two lines

### 2.1.0 (2025-08-24)

-   (@Apollon77) Update packages to allow using TypeScript 5.9.x

### 2.0.3 (2025-08-03)

-   (@GermanBluefox) Some packages were updated

### 2.0.2 (2025-05-20)

-   (mcm1957) TypeScript peerDependency has been removed

### 2.0.1 (2025-03-10)

-   (@foxriver76) make prettier peer dependency `>=`
-   (@foxriver76) remove TypeScript peer dependency

### 2.0.0 (2025-03-04)

-   (@GermanBluefox) Some eslint packages were updated with a major version (TypeScript 5.8)

### 1.0.1 (2025-03-04)

-   (@foxriver76) Disable `jsdoc/no-types` off for non-TypeScript files
-   (@mcm1957) Apply JavaScript rules also to `.mjs` and `.cjs` files

### 1.0.0 (2024-11-17)

-   (@GermanBluefox) Added `no-duplicate-imports` rule
-   (@mcm1957/@foxriver76) allow unused args with `_` prefix in JavaScript too

### 0.1.7 (2024-11-13)

-   (@foxriver76) Allow `require` imports for `.js` files

### 0.1.6 (2024-09-16)

-   (@GermanBluefox) Enforce the use of template literals instead of string concatenation: "Hello, " + name + "!" => `Hello, ${name}!`
-   (@GermanBluefox) Added `no-else-return` rule

### 0.1.5 (2024-09-12)

-   (@GermanBluefox) added ReactJS eslint config file

### 0.1.4 (2024-09-11)

-   (@GermanBluefox) adjust initial `prettier` rules

### 0.1.3 (2024-09-10)

-   (@foxriver76) fixed problems with tsconfig

### 0.1.2 (2024-09-06)

-   (@foxriver76) initial release
