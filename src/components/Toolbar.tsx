import { Camera } from "lucide-react";
import { useState, useCallback, useEffect, type ChangeEvent } from "react";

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
  const [isCompact, setIsCompact] = useState(false);

  // Scroll detection with RAF throttling for performance
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsCompact(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <div className="sticky top-0 z-40 flex justify-center px-4 pt-4 pb-2">
      <header
        className={`header-pill flex items-center justify-between w-full max-w-4xl transition-all duration-300 ${
          isCompact ? "px-4 py-2" : "px-6 py-3"
        }`}
      >
        {/* Mobile hamburger */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden btn-icon hover:bg-slate-100 rounded-full"
          aria-label="Toggle menu"
        >
          <svg
            className="w-5 h-5 text-slate-600"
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
        <div className="flex items-center gap-3">
          {/* <img
            src="/logo.svg"
            alt="Goc Decor"
            className={`w-auto transition-all duration-300 ${isCompact ? "h-7" : "h-9"}`}
          /> */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center shadow-lg">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-teal-700 to-teal-600 bg-clip-text text-transparent">
              SpaceShare
            </span>
          </div>
          {/* Nav icons - desktop only */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={onNewImage}
              className="icon-btn tooltip w-9 h-9 text-slate-500 hover:text-teal-600 hover:bg-slate-100/80"
              data-tooltip="New Image"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
            </button>
            <button
              onClick={onExport}
              disabled={!hasData}
              className="icon-btn tooltip w-9 h-9 text-slate-500 hover:text-teal-600 hover:bg-slate-100/80 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none"
              data-tooltip="Export JSON"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                />
              </svg>
            </button>
            <label
              className="icon-btn tooltip w-9 h-9 text-slate-500 hover:text-teal-600 hover:bg-slate-100/80 cursor-pointer"
              data-tooltip="Import JSON"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
              <input
                type="file"
                accept=".json"
                hidden
                onChange={handleImportChange}
              />
            </label>
            {hasData && (
              <button
                onClick={handleClearClick}
                className="icon-btn tooltip tooltip-danger w-9 h-9 text-red-400 hover:text-red-500 hover:bg-red-50/80"
                data-tooltip="Clear All"
              >
                <svg
                  className="w-5 h-5"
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
            )}
          </nav>
        </div>

        {/* Right side: tag count + notification style */}
        <div className="flex items-center gap-2">
          {/* Tag count badge */}
          {tagCount > 0 && (
            <div className="relative">
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-600">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                  />
                </svg>
              </div>
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] font-bold text-white bg-red-500 rounded-full px-1">
                {tagCount}
              </span>
            </div>
          )}

          {/* User avatar placeholder */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-sm font-bold">
            G
          </div>
        </div>
      </header>

      {/* Mobile drawer - positioned below the pill */}
      {isMenuOpen && (
        <div className="absolute top-full left-4 right-4 mt-2 bg-white rounded-2xl shadow-lg border border-slate-100 md:hidden motion-safe:animate-fade-in overflow-hidden">
          <div className="p-3 space-y-2">
            <button
              onClick={() => {
                onNewImage();
                setIsMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-xl
                bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700
                hover:from-teal-100 hover:to-teal-200 active:scale-95 transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              New Image
            </button>
            <button
              onClick={() => {
                onExport();
                setIsMenuOpen(false);
              }}
              disabled={!hasData}
              className="w-full btn-primary justify-center flex rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Export JSON
            </button>
            <label className="block w-full btn-primary text-center cursor-pointer rounded-xl">
              Import JSON
              <input
                type="file"
                accept=".json"
                hidden
                onChange={handleImportChange}
              />
            </label>
            {hasData && (
              <button
                onClick={handleClearClick}
                className="w-full py-3 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
