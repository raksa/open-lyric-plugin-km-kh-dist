import { createKhmerSpellcheckProvider } from './spellcheck-khmer-provider.js';
import { KM_KH_WEBFONT_FACE, normalizeKhmerWord } from './km_KH_language.js';
declare const olEditorPluginData: {
    id: string;
    /**
     * The Khmer example songs ship WITH the plugin (`examples/`), not with the
     * core package: a page that composes km-KH gets them in its Examples menu
     * (via `getRegisteredPluginDraftExamples()`), one that doesn't never bundles
     * them. They are Open Lyric songs, so — like the notation plugin's own
     * examples — they are offered only on the full shell, the one with the
     * lyric panel; the editor-only shell (`editor.html`) keeps to its plain
     * markdown examples.
     */
    exampleEditorShellModes: string[];
    exampleGroupTitle: string;
    examples: {
        id: string;
        fileName: string;
        title: string;
        description: string;
        content: string;
    }[];
    keyboard: {
        actionLabel: string;
        create: ({ editor, monaco, onStateChange, ownerDocument, ownerWindow, preferences, refs, }: {
            editor: any;
            monaco: any;
            onStateChange: any;
            ownerDocument: any;
            ownerWindow: any;
            preferences: any;
            refs: any;
        }) => {
            close(): void;
            destroy(): void;
            getState(): {
                isOpen: boolean;
                isMinimized: boolean;
                layoutId: string;
                layoutLabel: string;
                mode: string;
                position: {
                    left: any;
                    top: any;
                } | null;
                size: {
                    height: number;
                    width: number;
                } | null;
                targetKind: any;
            };
            open(): void;
            toggle(): void;
        };
        displayName: string;
        id: string;
        openActionId: string;
        closeActionId: string;
    };
    spellChecker: {
        actionLabel: string;
        af: string;
        aliases: string[];
        baseLetterPattern: RegExp;
        defaultEnabled: boolean;
        dictionaryName: string;
        dict: string;
        displayName: string;
        exactWordPattern: RegExp;
        languageCode: string;
        normalizeWord: typeof normalizeKhmerWord;
        providerFactory: typeof createKhmerSpellcheckProvider;
        suggestAffUrls: string[];
        wordPattern: RegExp;
        /**
         * This script separates words with an invisible character. The core reads
         * it for the word-suggest accept suffix, for deciding that a zero-width
         * space in a line is a real separator rather than stray invisible junk,
         * and (with {@link wordSeparatorPattern}) for repairing typed spaces.
         * Languages that omit it are treated as plain-space separated.
         */
        wordSeparator: string;
        wordSeparatorPattern: RegExp;
        /**
         * The hyphen that links the pieces of one written word: a word spread
         * over its notes (`ហា-លេ-លូ-យ៉ា`) or broken at the end of a line. The
         * core chains the words it links and reads each chain a second way, as
         * one word (`ហាលេលូយ៉ា`): a piece the dictionary does not know is no
         * misspelling when that word is correct.
         */
        compoundJoiner: string;
        /** See {@link KHMER_SUGGEST_TRIGGER_CHARACTERS}. */
        suggestTriggerCharacters: string[];
        /**
         * Menu label for the re-segmentation command. The command itself is
         * offered by the provider (`getSegmentationSuggestion`), which is what
         * gates the entry — this only names it, so the core spells out no
         * language.
         */
        segmentationActionLabel: string;
        /**
         * The code a Khmer misspelling marker carries, shown in the problem hover
         * as `spellcheck(khmer-lint)`: the engine that found it.
         */
        markerCode: string;
    };
    style: string[];
    /**
     * The faces this plugin makes available to every host that registers it,
     * read back through `getRegisteredPluginFonts()`. The core no longer names
     * any Khmer face: the app's initial font wait probes whatever is registered
     * here, and the app-page preview font-family datalist lists it.
     */
    fonts: {
        faces: any[];
        names: Readonly<{
            "editor-Battambang": "Battambang";
        }>;
        stack: string;
        sampleText: string;
    };
    /**
     * BCP-47 locales this plugin adds to the transcript plugin's locale picker,
     * ahead of its alphabetical block. Offering only — the transcript surface
     * starts on `DEFAULT_TRANSCRIPT_LOCALE` (`en-US`) on every page, whatever is
     * registered here, so composing km-KH never silently switches the
     * transcription language on the user. Picking `km-KH` is their call, and the
     * pick persists.
     *
     * It does still set the fallback locale tagged onto mobile keyboard
     * dictation (`getKeyboardTranscriptDefaultLocale()`), which is what routes
     * that text through Khmer word segmentation.
     */
    transcriptLocales: string[];
    pptxStyle: {
        fontFamilyChoices: any[];
        fontDetectionSampleText: string;
        fontSize: number;
    };
};
export { KM_KH_WEBFONT_FACE, olEditorPluginData };
