/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
import ts from 'typescript';
import { AbsoluteFsPath } from '../../file_system';
import { RequiredDelegations } from '../../util/src/typescript';
import { FileUpdate, InliningMode, ProgramDriver, UpdateMode } from './api';
/**
 * Delegates all methods of `ts.CompilerHost` to a delegate, with the exception of
 * `getSourceFile`, `fileExists` and `writeFile` which are implemented in `TypeCheckProgramHost`.
 *
 * If a new method is added to `ts.CompilerHost` which is not delegated, a type error will be
 * generated for this class.
 */
export declare class DelegatingCompilerHost implements Omit<RequiredDelegations<ts.CompilerHost>, 'getSourceFile' | 'fileExists' | 'writeFile'> {
    protected delegate: ts.CompilerHost;
    createHash: ts.CompilerHost['createHash'];
    directoryExists: ts.CompilerHost['directoryExists'];
    getCancellationToken: ts.CompilerHost['getCancellationToken'];
    getCanonicalFileName: ts.CompilerHost['getCanonicalFileName'];
    getCurrentDirectory: ts.CompilerHost['getCurrentDirectory'];
    getDefaultLibFileName: ts.CompilerHost['getDefaultLibFileName'];
    getDefaultLibLocation: ts.CompilerHost['getDefaultLibLocation'];
    getDirectories: ts.CompilerHost['getDirectories'];
    getEnvironmentVariable: ts.CompilerHost['getEnvironmentVariable'];
    getNewLine: ts.CompilerHost['getNewLine'];
    getParsedCommandLine: ts.CompilerHost['getParsedCommandLine'];
    getSourceFileByPath: ts.CompilerHost['getSourceFileByPath'];
    readDirectory: ts.CompilerHost['readDirectory'];
    readFile: ts.CompilerHost['readFile'];
    realpath: ts.CompilerHost['realpath'];
    resolveModuleNames: ts.CompilerHost['resolveModuleNames'];
    resolveTypeReferenceDirectives: ts.CompilerHost['resolveTypeReferenceDirectives'];
    trace: ts.CompilerHost['trace'];
    useCaseSensitiveFileNames: ts.CompilerHost['useCaseSensitiveFileNames'];
    getModuleResolutionCache: ts.CompilerHost['getModuleResolutionCache'];
    hasInvalidatedResolutions: ts.CompilerHost['hasInvalidatedResolutions'];
    resolveModuleNameLiterals: ts.CompilerHost['resolveModuleNameLiterals'];
    resolveTypeReferenceDirectiveReferences: ts.CompilerHost['resolveTypeReferenceDirectiveReferences'];
    get jsDocParsingMode(): ts.JSDocParsingMode | undefined;
    set jsDocParsingMode(mode: ts.JSDocParsingMode | undefined);
    constructor(delegate: ts.CompilerHost);
    private delegateMethod;
}
/**
 * Updates a `ts.Program` instance with a new one that incorporates specific changes, using the
 * TypeScript compiler APIs for incremental program creation.
 */
export declare class TsCreateProgramDriver implements ProgramDriver {
    private originalProgram;
    private originalHost;
    private options;
    private shimExtensionPrefixes;
    /**
     * A map of source file paths to replacement `ts.SourceFile`s for those paths.
     *
     * Effectively, this tracks the delta between the user's program (represented by the
     * `originalHost`) and the template type-checking program being managed.
     */
    private sfMap;
    private program;
    constructor(originalProgram: ts.Program, originalHost: ts.CompilerHost, options: ts.CompilerOptions, shimExtensionPrefixes: string[]);
    inliningMode: InliningMode;
    get supportsInlineOperations(): boolean;
    getProgram(): ts.Program;
    updateFiles(contents: Map<AbsoluteFsPath, FileUpdate>, updateMode: UpdateMode): void;
}
