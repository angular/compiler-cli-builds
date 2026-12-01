/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import { WrappedNodeExpr } from '@angular/compiler';
import ts from 'typescript';
import { AliasImportDeclaration } from './patch_alias_reference_resolution';
/**
 * Attaches a default import declaration to `expr` to indicate the dependency of `expr` on the
 * default import.
 */
export declare function attachDefaultImportDeclaration(expr: WrappedNodeExpr<unknown>, importDecl: ts.ImportDeclaration): void;
/**
 * Obtains the default import declaration that `expr` depends on, or `null` if there is no such
 * dependency.
 */
export declare function getDefaultImportDeclaration(expr: WrappedNodeExpr<unknown>): ts.ImportDeclaration | null;
/**
 * Attaches the author's import binding to `expr` to indicate that `expr` refers to the imported
 * symbol through that binding, so that the binding has to survive emit.
 */
export declare function attachAliasImportDeclaration(expr: WrappedNodeExpr<unknown>, aliasDecl: AliasImportDeclaration): void;
/**
 * Obtains the import binding that `expr` refers to an imported symbol through, or `null` if it
 * does not reuse an import.
 */
export declare function getAliasImportDeclaration(expr: WrappedNodeExpr<unknown>): AliasImportDeclaration | null;
/**
 * TypeScript has trouble with generating default imports inside of transformers for some module
 * formats. The issue is that for the statement:
 *
 * import X from 'some/module';
 * console.log(X);
 *
 * TypeScript will not use the "X" name in generated code. For normal user code, this is fine
 * because references to X will also be renamed. However, if both the import and any references are
 * added in a transformer, TypeScript does not associate the two, and will leave the "X" references
 * dangling while renaming the import variable. The generated code looks something like:
 *
 * const module_1 = require('some/module');
 * console.log(X); // now X is a dangling reference.
 *
 * Therefore, we cannot synthetically add default imports, and must reuse the imports that users
 * include. Doing this poses a challenge for imports that are only consumed in the type position in
 * the user's code. If Angular reuses the imported symbol in a value position (for example, we
 * see a constructor parameter of type Foo and try to write "inject(Foo)") we will also end up with
 * a dangling reference, as TS will elide the import because it was only used in the type position
 * originally.
 *
 * To avoid this, the compiler must patch the emit resolver, and should only do this for imports
 * which are actually consumed. The `DefaultImportTracker` keeps track of these imports as they're
 * encountered and emitted, and implements a transform which can correctly flag the imports as
 * required.
 *
 * Non-default imports could be replaced by an inserted "import * as X" style import instead, but
 * the compiler reuses the author's named and namespace imports as well where it can, which needs
 * the same treatment.
 */
export declare class DefaultImportTracker {
    /**
     * A `Map` which tracks the `Set` of import bindings that generated code refers to in a given
     * file name.
     */
    private sourceFileToUsedImports;
    recordUsedImport(importDecl: ts.ImportDeclaration): void;
    recordUsedAlias(aliasDecl: AliasImportDeclaration): void;
    /**
     * Narrows `importDecl` down to the bindings that generated code refers to, or returns `null` if
     * none of its bindings were reused.
     */
    filterUsedImport(importDecl: ts.ImportDeclaration): ts.ImportDeclaration | null;
    /**
     * Get a `ts.TransformerFactory` which will preserve the imports that were previously marked as
     * used.
     *
     * This transformer must run after any other transformers which call `recordUsedImport` or
     * `recordUsedAlias`.
     */
    importPreservingTransformer(): ts.TransformerFactory<ts.SourceFile>;
}
