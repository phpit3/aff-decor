'use client';

import { useCallback, useRef, type MouseEvent, type TouchEvent } from "react";
import {
  TransformWrapper,
  TransformComponent,
  useControls,
} from "react-zoom-pan-pinch";
import type { ImageTag } from "@/types";
import { Marker } from "./Marker";

interface TaggableImageProps {
  src: string;
  tags: ImageTag[];
  pendingPosition?: { x: number; y: number } | null;
  onAddTag: (x: number, y: number) => void;
  onEditTag: (id: string) => void;
  onDeleteTag: (id: string) => void;
}

/**
 * Zoom control buttons for the image viewer
 */
function ZoomControls() {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="absolute bottom-4 right-4 z-20 flex gap-2">
      <button
        onClick={() => zoomIn()}
        className="btn-icon bg-white/90 shadow-lg hover:bg-white"
        aria-label="Zoom in"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      </button>
      <button
        onClick={() => zoomOut()}
        className="btn-icon bg-white/90 shadow-lg hover:bg-white"
        aria-label="Zoom out"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M18 12H6"
          />
        </svg>
      </button>
      <button
        onClick={() => resetTransform()}
        className="btn-icon bg-white/90 shadow-lg hover:bg-white"
        aria-label="Reset zoom"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
          />
        </svg>
      </button>
    </div>
  );
}

/**
 * Image container with pinch-zoom and click-to-tag functionality
 */
export function TaggableImage({
  src,
  tags,
  pendingPosition,
  onAddTag,
  onEditTag,
  onDeleteTag,
}: TaggableImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerDownRef = useRef<{ x: number; y: number; time: number } | null>(null);

  // Unified handler for both mouse and touch
  const handlePointerDown = useCallback((clientX: number, clientY: number) => {
    pointerDownRef.current = { x: clientX, y: clientY, time: Date.now() };
  }, []);

  const handlePointerUp = useCallback(
    (clientX: number, clientY: number, target: HTMLElement) => {
      const startPos = pointerDownRef.current;
      if (!startPos) return;

      const dx = Math.abs(clientX - startPos.x);
      const dy = Math.abs(clientY - startPos.y);
      const elapsed = Date.now() - startPos.time;

      // If moved more than 10px or held longer than 500ms (pinch/pan), ignore
      if (dx > 10 || dy > 10 || elapsed > 500) {
        pointerDownRef.current = null;
        return;
      }

      // Don't add tag if clicking on a marker
      if (target.closest('[data-marker]')) {
        pointerDownRef.current = null;
        return;
      }

      const container = containerRef.current;
      if (!container) {
        pointerDownRef.current = null;
        return;
      }

      const rect = container.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;

      onAddTag(x, y);
      pointerDownRef.current = null;
    },
    [onAddTag]
  );

  // Mouse events
  const handleMouseDown = useCallback((e: MouseEvent<HTMLDivElement>) => {
    handlePointerDown(e.clientX, e.clientY);
  }, [handlePointerDown]);

  const handleMouseUp = useCallback((e: MouseEvent<HTMLDivElement>) => {
    handlePointerUp(e.clientX, e.clientY, e.target as HTMLElement);
  }, [handlePointerUp]);

  // Touch events
  const handleTouchStart = useCallback((e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      handlePointerDown(touch.clientX, touch.clientY);
    }
  }, [handlePointerDown]);

  const handleTouchEnd = useCallback((e: TouchEvent<HTMLDivElement>) => {
    if (e.changedTouches.length === 1) {
      const touch = e.changedTouches[0];
      handlePointerUp(touch.clientX, touch.clientY, e.target as HTMLElement);
    }
  }, [handlePointerUp]);

  return (
    <div className="relative w-full max-w-full overflow-hidden rounded-xl bg-slate-100 shadow-md">
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        centerOnInit
        doubleClick={{ disabled: true }}
        panning={{ velocityDisabled: true }}
      >
        <ZoomControls />
        <TransformComponent
          wrapperStyle={{ width: "100%", height: "100%" }}
          contentStyle={{ width: "100%", height: "100%" }}
        >
          <div
            ref={containerRef}
            className="relative inline-block w-full cursor-crosshair"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={src}
              alt="Taggable"
              className="w-full h-auto select-none pointer-events-none"
              draggable={false}
            />

            {/* Pending marker (red) - shown while adding tag */}
            {pendingPosition && (
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
                style={{ left: `${pendingPosition.x}%`, top: `${pendingPosition.y}%` }}
              >
                <div className="relative">
                  <div className="absolute inset-0 w-4 h-4 -m-1 bg-red-500/30 rounded-full animate-ping" />
                  <div className="w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-lg" />
                </div>
              </div>
            )}

            {/* Saved markers (teal) */}
            {tags.map((tag) => (
              <Marker
                key={tag.id}
                tag={tag}
                onEdit={() => onEditTag(tag.id)}
                onDelete={() => onDeleteTag(tag.id)}
              />
            ))}
          </div>
        </TransformComponent>
      </TransformWrapper>

      {/* Mobile hint */}
      <div className="md:hidden absolute top-4 left-4 z-20 px-3 py-1.5 bg-black/60 text-white text-xs rounded-full">
        Pinch to zoom - Tap to tag
      </div>
    </div>
  );
}
