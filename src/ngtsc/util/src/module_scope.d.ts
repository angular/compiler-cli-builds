/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import ts from 'typescript';
/**
 * A value binding declared in the top-level (module) scope of a source file.
 *
 * - `local`: declared in the file itself (`const`, `let`, `var`, `function`, `class`, `enum`,
 *   instantiated `namespace`, or `import x = ...`).
 * - `import`: introduced by an ES import. `importedName` is the name of the export (`'default'` for
 *   default imports), or `null` for namespace imports (`import * as ns from '...'`).
 */
export type ModuleScopeSymbol = {
    kind: 'local';
    name: string;
    node: ts.Node;
} | {
    kind: 'import';
    name: string;
    moduleSpecifier: string;
    importedName: string | null;
    isTypeOnly: boolean;
    node: ts.Identifier;
};
/**
 * Collects the value bindings declared in the top-level scope of `sf`, keyed by name.
 *
 * This is a purely syntactic analysis: it does not use the type checker, so it also works in local
 * compilation mode. Type-only declarations (interfaces, type aliases) are not included, since they
 * can't be referenced from a template expression.
 */
export declare function getModuleScopeSymbols(sf: ts.SourceFile): Map<string, ModuleScopeSymbol>;
