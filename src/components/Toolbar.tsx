import { useState, useCallback, type ChangeEvent } from "react";

interface ToolbarProps {
  onExport: () => void;
  onImport: (file: File) => void;
  onClear: () => void;
  onNewImage: () => void;
  hasData: boolean;
  tagCount: number;
}

/**
 * Responsive toolbar with hamburger menu for mobile
 */
export function Toolbar({
  onExport,
  onImport,
  onClear,
  onNewImage,
  hasData,
  tagCount,
}: ToolbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleImportChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        onImport(file);
        event.target.value = "";
        setIsMenuOpen(false);
      }
    },
    [onImport]
  );

  const handleClearClick = useCallback(() => {
    if (window.confirm("Clear all data?")) {
      onClear();
      setIsMenuOpen(false);
    }
  }, [onClear]);

  return (
    <header className="header-gradient border-b border-teal-100/30 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        {/* Mobile hamburger */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden btn-icon hover:bg-slate-100"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6 text-slate-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Goc Decor" className="h-12 w-auto" />
          <span className="hidden sm:inline text-sm text-slate-400">
            Image Tagging
          </span>
        </div>

        {/* Tag count badge - mobile */}
        {tagCount > 0 && (
          <span className="md:hidden px-2 py-1 text-xs font-medium bg-teal-100 text-teal-700 rounded-full">
            {tagCount}
          </span>
        )}

        {/* Desktop actions */}
        <nav className="hidden md:flex items-center gap-3">
          {tagCount > 0 && (
            <span className="text-sm text-slate-500">
              {tagCount} tag{tagCount !== 1 ? "s" : ""}
            </span>
          )}
          <button
            onClick={onNewImage}
            className="group flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg
              bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 border border-teal-200
              hover:from-teal-100 hover:to-teal-200 hover:border-teal-300 hover:shadow-md
              transition-all duration-200 active:scale-95"
          >
            <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            New Image
          </button>
          <button
            onClick={onExport}
            disabled={!hasData}
            className="group btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Export
          </button>
          <label className="group btn-primary flex items-center gap-2 cursor-pointer">
            <svg className="w-4 h-4 transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Import
            <input
              type="file"
              accept=".json"
              hidden
              onChange={handleImportChange}
            />
          </label>
          <button
            onClick={handleClearClick}
            disabled={!hasData}
            className="group btn-icon text-red-400 hover:text-red-500 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            aria-label="Clear all"
          >
            <svg
              className="w-5 h-5 transition-transform group-hover:scale-110"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
              />
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white motion-safe:animate-slide-down">
          <div className="px-4 py-3 space-y-2">
            <button
              onClick={() => {
                onNewImage();
                setIsMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg
                bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 border border-teal-200
                hover:from-teal-100 hover:to-teal-200 active:scale-95 transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              New Image
            </button>
            <button
              onClick={() => {
                onExport();
                setIsMenuOpen(false);
              }}
              disabled={!hasData}
              className="w-full btn-primary justify-center flex disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Export JSON
            </button>
            <label className="block w-full btn-primary text-center cursor-pointer">
              Import JSON
              <input
                type="file"
                accept=".json"
                hidden
                onChange={handleImportChange}
              />
            </label>
            <button
              onClick={handleClearClick}
              disabled={!hasData}
              className="w-full btn-secondary text-red-500 border-red-200 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
