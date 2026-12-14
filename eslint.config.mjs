import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import eslint from '@eslint/js';
import jsdoc from 'eslint-plugin-jsdoc';
import tseslint from 'typescript-eslint';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
// eslint-plugin-import-x is registered under the name `import` to keep the rule IDs (e.g. `import/no-duplicates`)
import importPlugin from 'eslint-plugin-import-x';

/** Glob patterns for TypeScript rules */
const TS_SELECTOR = ['**/*.ts', '**/*.tsx'];
/** Glob patterns for JavaScript rules */
const JS_SELECTOR = ['**/*.js', '**/*.cjs', '**/*.mjs'];

/**
 * Rules for JSDOC plugin usages on TypeScript files
 */
const jsdocTsRules = {
    'jsdoc/require-returns': 0,
    'jsdoc/tag-lines': ['error', 'never', { startLines: 1 }],
    'jsdoc/no-blank-blocks': ['error', { enableFixer: true }],
    'jsdoc/require-jsdoc': [
        'warn',
        {
            publicOnly: true,
            require: { ClassDeclaration: true, MethodDefinition: true, FunctionDeclaration: true },
            contexts: ['TSInterfaceDeclaration', 'TSMethodSignature', 'TSPropertySignature'],
        },
    ],
};

/**
 * Specific rules for jsdoc plugin onn plain JS files
 */
const jsdocJsRules = {
    ...jsdocTsRules,
    'jsdoc/no-types': 0,
};

/**
 * Rules for all unicorn plugin usages
 */
const unicornRules = {
    'unicorn/prefer-module': 'error',
    'unicorn/prefer-node-protocol': 'error',
};

/**
 * General rules, applied to all files
 */
const generalRules = {
    curly: ['error'],
    'brace-style': 'error',
    'dot-notation': 'off',
    'quote-props': ['error', 'as-needed'],
    'no-else-return': 'error',
    // https://eslint.org/docs/latest/rules/prefer-template
    // Enforce the use of template literals instead of string concatenation: "Hello, " + name + "!" => `Hello, ${name}!`
    'prefer-template': 'error',
    'no-duplicate-imports': 'off',
    'import/no-duplicates': 'error',
    '@typescript-eslint/no-unsafe-assignment': 'off',
    '@typescript-eslint/no-unused-expressions': 'off',
    '@typescript-eslint/no-unused-vars': [
        'error',
        {
            ignoreRestSiblings: true,
            argsIgnorePattern: '^_',
            caughtErrors: 'all',
        },
    ],
};

/** General TypeScript rules */
const tsRules = {
    '@typescript-eslint/no-parameter-properties': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/unbound-method': 'off',
    '@typescript-eslint/no-use-before-define': [
        'error',
        {
            functions: false,
            typedefs: false,
            classes: false,
        },
    ],
    '@typescript-eslint/no-object-literal-type-assertion': 'off',
    '@typescript-eslint/interface-name-prefix': 'off',
    '@typescript-eslint/no-non-null-assertion': 'off',
    '@typescript-eslint/no-inferrable-types': [
        'error',
        {
            ignoreProperties: true,
            ignoreParameters: true,
        },
    ],
    '@typescript-eslint/ban-ts-comment': [
        'error',
        {
            'ts-expect-error': false,
            'ts-ignore': true,
            'ts-nocheck': true,
            'ts-check': false,
        },
    ],
    '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
            allowNumber: true,
            allowBoolean: true,
            allowAny: true,
            allowNullish: true,
        },
    ],
    '@typescript-eslint/no-misused-promises': [
        'error',
        {
            checksVoidReturn: false,
        },
    ],
    '@typescript-eslint/explicit-function-return-type': [
        'error',
        {
            allowTypedFunctionExpressions: true,
            allowExpressions: true,
        },
    ],
    '@typescript-eslint/no-floating-promises': 'warn',
    '@typescript-eslint/no-for-in-array': 'warn',
    '@typescript-eslint/no-unsafe-enum-comparison': 'off',
    '@typescript-eslint/no-unsafe-argument': 'off',
    '@typescript-eslint/no-unsafe-member-access': 'off',
    '@typescript-eslint/no-unsafe-return': 'off',
    '@typescript-eslint/no-unsafe-call': 'off',
    '@typescript-eslint/no-implied-eval': 'off',
    '@typescript-eslint/explicit-module-boundary-types': [
        'error',
        {
            allowArgumentsExplicitlyTypedAsAny: true,
        },
    ],
    '@typescript-eslint/no-this-alias': 'off',
    '@typescript-eslint/dot-notation': [
        'error',
        {
            allowPrivateClassPropertyAccess: true,
            allowProtectedClassPropertyAccess: true,
        },
    ],
    '@typescript-eslint/no-unsafe-declaration-merging': 'off',
    '@typescript-eslint/consistent-type-imports': 'error',
    '@typescript-eslint/consistent-type-exports': 'error',
};

/** Separate config for .js, .cjs and .mjs files which is applied internally */
const plainJsConfig = {
    ...tseslint.configs.disableTypeChecked,
    rules: {
        ...tseslint.configs.disableTypeChecked.rules,
        '@typescript-eslint/no-require-imports': 'off',
    },
};

/** @type {import("eslint").Linter.Config[]} */
export default tseslint.config(
    eslint.configs.recommended,
    ...tseslint.configs.recommendedTypeChecked,
    jsdoc.configs['flat/recommended-typescript'],
    eslintPluginPrettierRecommended,
    {
        languageOptions: {
            globals: globals.node,
            parserOptions: {
                projectService: true,
            },
        },
    },
    {
        plugins: { 
            jsdoc,
            import: importPlugin,
        },
        files: JS_SELECTOR,
        rules: jsdocJsRules,
    },
    {
        plugins: { 
            jsdoc,
            import: importPlugin,
        },
        files: TS_SELECTOR,
        rules: jsdocTsRules,
    },
    {
        plugins: {
            import: importPlugin,
        },
        rules: generalRules,
    },
    {
        files: TS_SELECTOR,
        rules: tsRules,
    },
    {
        files: JS_SELECTOR,
        ...plainJsConfig,
    },
);

/**
 * Additional rules for ESM modules
 */
export const esmConfig = [
    {
        plugins: { 
            unicorn: eslintPluginUnicorn,
            import: importPlugin,
        },
        rules: unicornRules,
    },
];

/**
 * Rules of `@eslint-react/eslint-plugin` which replace the rules of `plugin:react/recommended`
 * (`eslint-plugin-react` does not support ESLint 10).
 *
 * Rules without a replacement: `react/jsx-no-duplicate-props`, `react/jsx-no-undef`, `react/jsx-uses-react`,
 * `react/jsx-uses-vars`, `react/require-render-return` (covered by TypeScript and the scope analysis of the TypeScript parser),
 * `react/react-in-jsx-scope` (not needed with the new JSX transform), `react/no-string-refs` (removed in React 19)
 * and `react/no-unescaped-entities`.
 */
const reactRules = {
    // react/display-name
    '@eslint-react/no-missing-component-display-name': 'error',
    // react/jsx-key
    '@eslint-react/no-missing-key': 'error',
    // react/jsx-no-comment-textnodes
    '@eslint-react/jsx-no-comment-textnodes': 'error',
    // react/jsx-no-target-blank
    '@eslint-react/dom-no-unsafe-target-blank': 'error',
    // react/no-children-prop
    '@eslint-react/jsx-no-children-prop': 'error',
    // react/no-danger-with-children
    '@eslint-react/dom-no-dangerously-set-innerhtml-with-children': 'error',
    // react/no-deprecated
    '@eslint-react/no-component-will-mount': 'error',
    '@eslint-react/no-component-will-receive-props': 'error',
    '@eslint-react/no-component-will-update': 'error',
    '@eslint-react/dom-no-render': 'error',
    '@eslint-react/dom-no-hydrate': 'error',
    // react/no-direct-mutation-state
    '@eslint-react/no-direct-mutation-state': 'error',
    // react/no-find-dom-node
    '@eslint-react/dom-no-find-dom-node': 'error',
    // react/no-render-return-value
    '@eslint-react/dom-no-render-return-value': 'error',
    // react/no-unknown-property
    '@eslint-react/dom-no-unknown-property': 'error',
    // react/no-unused-class-component-methods
    // Disallow declaring unused members of component class
    '@eslint-react/no-unused-class-component-members': 'warn',
};

/**
 * Config for React projects
 */
export const reactConfig = [
    {
        plugins: {
            '@eslint-react': eslintReact,
            'react-hooks': reactHooksPlugin,
            import: importPlugin,
        },
        rules: {
            ...reactRules,
            ...reactHooksPlugin.configs.recommended.rules,
            // https://eslint.org/docs/latest/rules/class-methods-use-this
            // Make a warning if the method should be `static` and enforce that class methods utilize this
            'class-methods-use-this': 'warn',
            // https://typescript-eslint.io/rules/restrict-template-expressions/
            // Enforce template literal expressions to be of a string type.
            '@typescript-eslint/restrict-template-expressions': 'off',
        },
        languageOptions: {
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
                ecmaVersion: 12,
                // for @typescript/eslint-parser
                jsxPragma: 'React',
            },
        },
        settings: {
            'react-x': {
                // Automatically detect the React version
                version: 'detect',
            },
        },
    },
];
