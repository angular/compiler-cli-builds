/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import ts from 'typescript';
import { TemplateDiagnostic } from '../api';
import { TypeCheckSourceResolver } from './tcb_util';
/**
 * Determines if a template diagnostic with the given error code should be reported. Some
 * diagnostics are produced because of the way TCBs are generated; those diagnostics should not be
 * reported as type check errors of the template.
 */
export declare function shouldReportTemplateDiagnostic(code: number | string | undefined, tcbText?: string, startOffset?: number): boolean;
/**
 * Determines if the diagnostic should be reported. Some diagnostics are produced because of the
 * way TCBs are generated; those diagnostics should not be reported as type check errors of the
 * template.
 */
export declare function shouldReportDiagnostic(diagnostic: ts.Diagnostic): boolean;
/**
 * Attempts to translate a TypeScript diagnostic produced during template type-checking to their
 * location of origin, based on the comments that are emitted in the TCB code.
 *
 * If the diagnostic could not be translated, `null` is returned to indicate that the diagnostic
 * should not be reported at all. This prevents diagnostics from non-TCB code in a user's source
 * file from being reported as type-check errors.
 */
export declare function translateDiagnostic(diagnostic: ts.Diagnostic, resolver: TypeCheckSourceResolver): TemplateDiagnostic | null;
/**
 * Template and host binding expressions read bare names from the component instance (`foo` is
 * `this.foo`), so a symbol that is imported or declared in the component's file, or a global, can't
 * be used directly. When TS reports that such a property doesn't exist, checks whether the name
 * refers to a value in the file or a global. If so, returns a sentence suggesting to expose it as a
 * member of the class, e.g. `protected readonly foo = foo;`. Otherwise returns `null`.
 *
 * @param tsDiagnostic Diagnostic reported by TS in a type-check block.
 * @param componentFile Source file declaring the component or directive.
 * @param typeChecker Type checker of the program containing the type-check block.
 */
export declare function getExposeSymbolSuggestion(tsDiagnostic: ts.Diagnostic, componentFile: ts.SourceFile, typeChecker: ts.TypeChecker): string | null;
/**
 * Appends the suggestion from `getExposeSymbolSuggestion` (if any) to the message of a translated
 * template diagnostic.
 */
export declare function addExposeSymbolSuggestion<T extends ts.Diagnostic>(templateDiagnostic: T, tsDiagnostic: ts.Diagnostic, componentFile: ts.SourceFile, typeChecker: ts.TypeChecker): T;
