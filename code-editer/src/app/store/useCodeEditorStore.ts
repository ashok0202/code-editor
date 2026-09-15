import { LANGUAGE_CONFIG } from "@/app/(root)/_constants";
import { CodeEditorState } from "@/types";
import { create } from "zustand";
import type { editor } from "monaco-editor";

const DEFAULT_LANGUAGE = "javascript";
const DEFAULT_THEME = "vs-dark";
const DEFAULT_FONT_SIZE = 16;

const STORAGE_KEYS = {
  language: "editor-language",
  theme: "editor-theme",
  fontSize: "editor-font-size",
};

const getCodeStorageKey = (language: string) => `editor-code-${language}`;

const isBrowser = () => typeof window !== "undefined";

const getStoredValue = <T>(
  key: string,
  fallback: T,
  parser?: (value: string) => T,
): T => {
  if (!isBrowser()) return fallback;

  const value = localStorage.getItem(key);

  if (value === null) return fallback;

  return parser ? parser(value) : (value as T);
};

const setStoredValue = (key: string, value: string) => {
  if (!isBrowser()) return;

  localStorage.setItem(key, value);
};

const getInitialState = () => ({
  language: getStoredValue(STORAGE_KEYS.language, DEFAULT_LANGUAGE),
  theme: getStoredValue(STORAGE_KEYS.theme, DEFAULT_THEME),
  fontSize: getStoredValue(STORAGE_KEYS.fontSize, DEFAULT_FONT_SIZE, Number),
});

export const useCodeEditorStore = create<CodeEditorState>((set, get) => ({
  ...getInitialState(),

  output: "",
  error: null,
  isRunning: false,
  editor: null,
  executionResult: null,
  editingSnippet: null,

  getCode: () => {
    return get().editor?.getValue() ?? "";
  },

  setEditor: (editorInstance: editor.IStandaloneCodeEditor) => {
    const { editingSnippet, language } = get();

    const code =
      editingSnippet?.code ?? getStoredValue(getCodeStorageKey(language), "");

    if (code) {
      editorInstance.setValue(code);
    }

    set({
      editor: editorInstance,
    });
  },

  setEditingSnippet: (snippet) => {
    const editorInstance = get().editor;

    if (!snippet) {
      set({
        editingSnippet: null,
      });
      return;
    }

    const currentSnippet = get().editingSnippet;

    const isSameSnippet =
      currentSnippet?.id === snippet.id &&
      currentSnippet.code === snippet.code &&
      currentSnippet.title === snippet.title &&
      currentSnippet.language === snippet.language;

    if (isSameSnippet) return;

    setStoredValue(STORAGE_KEYS.language, snippet.language);

    set({
      editingSnippet: snippet,
      language: snippet.language,
      output: "",
      error: null,
      executionResult: null,
    });

    if (editorInstance && editorInstance.getValue() !== snippet.code) {
      editorInstance.setValue(snippet.code);
    }
  },

  clearEditingSnippet: () => {
    set({
      editingSnippet: null,
    });
  },

  setTheme: (theme) => {
    setStoredValue(STORAGE_KEYS.theme, theme);

    set({
      theme,
    });
  },

  setFontSize: (fontSize) => {
    setStoredValue(STORAGE_KEYS.fontSize, String(fontSize));

    set({
      fontSize,
    });
  },

  setLanguage: (language) => {
    const { editor: editorInstance, language: currentLanguage } = get();

    // save current code before language change
    if (editorInstance) {
      setStoredValue(
        getCodeStorageKey(currentLanguage),
        editorInstance.getValue(),
      );
    }

    setStoredValue(STORAGE_KEYS.language, language);

    const nextCode = getStoredValue(getCodeStorageKey(language), "");

    if (editorInstance) {
      editorInstance.setValue(nextCode);
    }

    set({
      language,
      editingSnippet: null,
      output: "",
      error: null,
      executionResult: null,
    });
  },

  runCode: async () => {
    const { language, getCode } = get();

    const code = getCode().trim();

    if (!code) {
      set({
        error: "Please enter some code",
        output: "",
        executionResult: null,
      });

      return;
    }

    const languageConfig = LANGUAGE_CONFIG[language];

    if (!languageConfig) {
      set({
        error: `Unsupported language: ${language}`,
      });

      return;
    }

    set({
      isRunning: true,
      error: null,
      output: "",
    });

    try {
      const runtime = languageConfig.pistonRuntime;

      const response = await fetch("http://localhost:2000/api/v2/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: runtime.language,
          version: runtime.version,
          files: [
            {
              content: code,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`Execution request failed: ${response.status}`);
      }

      const data = await response.json();

      const apiError = data.message;

      const compileError =
        data.compile?.code !== 0
          ? data.compile.stderr || data.compile.output
          : null;

      const runtimeError =
        data.run?.code !== 0 ? data.run.stderr || data.run.output : null;

      const executionError = apiError || compileError || runtimeError;

      if (executionError) {
        set({
          error: executionError,
          output: "",
          executionResult: {
            code,
            output: "",
            error: executionError,
          },
        });

        return;
      }

      const output = data.run?.output?.trim() ?? "";
      set({
        output,
        error: null,
        executionResult: {
          code,
          output,
          error: null,
        },
      });
    } catch (error) {
      console.error("Error running code:", error);

      const errorMessage =
        error instanceof Error ? error.message : "Error running code";

      set({
        error: errorMessage,
        output: "",
        executionResult: {
          code,
          output: "",
          error: errorMessage,
        },
      });
    } finally {
      set({
        isRunning: false,
      });
    }
  },
}));

export const getExecutionResult = () =>
  useCodeEditorStore.getState().executionResult;
