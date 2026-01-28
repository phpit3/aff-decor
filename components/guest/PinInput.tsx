"use client";

/**
 * PIN Input component - 6-digit PIN with separate boxes
 * Features: auto-focus, paste handling, dot masking, shake animation
 * Mobile-first: numeric keyboard via inputMode
 */

import { useState, useRef, useEffect, useCallback, KeyboardEvent, ClipboardEvent } from "react";
import { cn } from "@/lib/utils";

interface PinInputProps {
  /** Number of PIN digits */
  length?: number;
  /** Callback when all digits entered */
  onComplete: (pin: string) => void;
  /** Display mode: dots for security or numbers */
  displayMode?: "dot" | "number";
  /** Disable input */
  disabled?: boolean;
  /** Show error state with shake animation */
  error?: boolean;
  /** Auto-focus on mount */
  autoFocus?: boolean;
  /** Clear input externally */
  clearTrigger?: number;
}

export function PinInput({
  length = 6,
  onComplete,
  displayMode = "dot",
  disabled = false,
  error = false,
  autoFocus = true,
  clearTrigger = 0,
}: PinInputProps) {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const [focusedIndex, setFocusedIndex] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Clear input when clearTrigger changes
  useEffect(() => {
    if (clearTrigger > 0) {
      setValues(Array(length).fill(""));
      setFocusedIndex(0);
      inputRefs.current[0]?.focus();
    }
  }, [clearTrigger, length]);

  // Auto-focus first input on mount
  useEffect(() => {
    if (autoFocus && !disabled) {
      inputRefs.current[0]?.focus();
    }
  }, [autoFocus, disabled]);

  // Check completion when values change
  useEffect(() => {
    const pin = values.join("");
    if (pin.length === length && !values.includes("")) {
      onComplete(pin);
    }
  }, [values, length, onComplete]);

  const handleChange = useCallback(
    (index: number, value: string) => {
      // Only accept single digit
      const digit = value.replace(/\D/g, "").slice(-1);
      if (!digit) return;

      const newValues = [...values];
      newValues[index] = digit;
      setValues(newValues);

      // Auto-advance to next input
      if (index < length - 1) {
        setFocusedIndex(index + 1);
        inputRefs.current[index + 1]?.focus();
      }
    },
    [values, length]
  );

  const handleKeyDown = useCallback(
    (index: number, e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace") {
        e.preventDefault();
        const newValues = [...values];

        if (values[index]) {
          // Clear current digit
          newValues[index] = "";
          setValues(newValues);
        } else if (index > 0) {
          // Move to previous and clear
          newValues[index - 1] = "";
          setValues(newValues);
          setFocusedIndex(index - 1);
          inputRefs.current[index - 1]?.focus();
        }
      } else if (e.key === "ArrowLeft" && index > 0) {
        setFocusedIndex(index - 1);
        inputRefs.current[index - 1]?.focus();
      } else if (e.key === "ArrowRight" && index < length - 1) {
        setFocusedIndex(index + 1);
        inputRefs.current[index + 1]?.focus();
      }
    },
    [values, length]
  );

  const handlePaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData("text");
      const digits = pastedData.replace(/\D/g, "").slice(0, length);

      if (digits.length === 0) return;

      const newValues = [...values];
      for (let i = 0; i < digits.length; i++) {
        newValues[i] = digits[i];
      }
      setValues(newValues);

      // Focus last filled or next empty
      const nextIndex = Math.min(digits.length, length - 1);
      setFocusedIndex(nextIndex);
      inputRefs.current[nextIndex]?.focus();
    },
    [values, length]
  );

  const handleFocus = useCallback((index: number) => {
    setFocusedIndex(index);
  }, []);

  return (
    <div
      className={cn(
        "flex gap-2 sm:gap-3 justify-center",
        error && "animate-shake"
      )}
    >
      {Array.from({ length }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "w-10 h-12 sm:w-12 sm:h-14 rounded-xl border-2 flex items-center justify-center",
            "transition-all duration-200",
            {
              "border-slate-200 bg-slate-50/50": !values[index] && !error && focusedIndex !== index,
              "border-brand-primary bg-white ring-3 ring-brand-primary/10": focusedIndex === index && !error,
              "border-brand-primary bg-white": values[index] && !error,
              "border-red-400 bg-red-50": error,
            }
          )}
        >
          <input
            ref={(el) => { inputRefs.current[index] = el; }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={displayMode === "dot" && values[index] ? "●" : values[index]}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={() => handleFocus(index)}
            disabled={disabled}
            autoComplete="one-time-code"
            className={cn(
              "w-full h-full text-center text-xl sm:text-2xl font-bold",
              "bg-transparent outline-none",
              "text-brand-dark",
              disabled && "opacity-50 cursor-not-allowed"
            )}
            aria-label={`Số PIN thứ ${index + 1} trong ${length}`}
          />
        </div>
      ))}
    </div>
  );
}
