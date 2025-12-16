# Phase 03: Polygon Drawing

## Context

- **Parent Plan**: [plan.md](./plan.md)
- **Dependencies**: [Phase 02](./phase-02-image-upload.md) completed
- **Related Docs**:
  - [Polygon Libraries Research](./research/researcher-251215-polygon-libraries.md)
  - [Annotation UX Research](./research/researcher-251215-annotation-ux-data.md)

## Overview

- **Date**: 2025-12-15
- **Priority**: High
- **Status**: Pending
- **Estimated Complexity**: Complex

## Requirements

1. Click-to-add-point polygon drawing
2. Visual feedback: points, lines, cursor
3. Close polygon by clicking first point
4. Cancel drawing with Escape key
5. Multiple polygons per image
6. Undo/redo support
7. Select and edit existing polygons

## Architecture

```
components/
├── AnnotationCanvas.tsx      # Updated with drawing layer
├── PolygonLayer.tsx          # Polygon rendering
│   ├── ActivePolygon         # Currently drawing
│   └── CompletedPolygons     # Closed polygons
├── DrawingControls.tsx       # Tool buttons

hooks/
├── useAnnotationState.ts     # Reducer + history
├── useKeyboardShortcuts.ts   # Hotkey handling
```

**State Shape**:
```typescript
interface AnnotationState {
  polygons: Polygon[];
  activePolygon: Point[] | null;  // Currently drawing
  selectedId: string | null;
  history: Polygon[][];
  historyStep: number;
}
```

## Implementation Steps

1. **Create annotation state reducer**
   ```typescript
   // src/hooks/useAnnotationState.ts
   type Action =
     | { type: 'ADD_POINT'; point: Point }
     | { type: 'CLOSE_POLYGON'; tag: string }
     | { type: 'CANCEL_DRAWING' }
     | { type: 'SELECT_POLYGON'; id: string | null }
     | { type: 'DELETE_POLYGON'; id: string }
     | { type: 'UNDO' }
     | { type: 'REDO' };

   function annotationReducer(state: AnnotationState, action: Action) {
     // Implementation with Immer for immutable updates
   }
   ```

2. **Implement point-by-point drawing**
   ```typescript
   // On canvas click
   const handleCanvasClick = (e: KonvaEventObject<MouseEvent>) => {
     const pos = e.target.getStage()?.getPointerPosition();
     if (!pos) return;

     // Check if clicking near first point to close
     if (state.activePolygon && state.activePolygon.length >= 3) {
       const first = state.activePolygon[0];
       if (isPointNear(pos, first, CLOSE_THRESHOLD)) {
         dispatch({ type: 'CLOSE_POLYGON', tag: '' });
         return;
       }
     }

     dispatch({ type: 'ADD_POINT', point: pos });
   };
   ```

3. **Create point proximity detection**
   ```typescript
   // src/utils/geometry.ts
   const CLOSE_THRESHOLD = 10; // pixels

   function isPointNear(p1: Point, p2: Point, threshold: number): boolean {
     return Math.hypot(p1.x - p2.x, p1.y - p2.y) < threshold;
   }

   function getPolygonCentroid(points: Point[]): Point {
     const x = points.reduce((sum, p) => sum + p.x, 0) / points.length;
     const y = points.reduce((sum, p) => sum + p.y, 0) / points.length;
     return { x, y };
   }
   ```

4. **Create PolygonLayer component**
   ```tsx
   // src/components/PolygonLayer.tsx
   interface PolygonLayerProps {
     polygons: Polygon[];
     activePoints: Point[] | null;
     selectedId: string | null;
     onSelect: (id: string | null) => void;
   }

   // Render:
   // - Completed polygons as Konva.Line (closed)
   // - Active polygon as Konva.Line (open) + points
   // - First point highlighted for close detection
   ```

5. **Render polygon with Konva**
   ```tsx
   <Line
     points={polygon.points.flatMap(p => [p.x, p.y])}
     stroke={polygon.color}
     strokeWidth={2}
     fill={polygon.color + '40'} // 25% opacity
     closed={true}
     onClick={() => onSelect(polygon.id)}
   />
   ```

6. **Render active drawing state**
   ```tsx
   {/* Active polygon lines */}
   <Line
     points={activePoints.flatMap(p => [p.x, p.y])}
     stroke="#3B82F6"
     strokeWidth={2}
     dash={[5, 5]}
   />

   {/* Point circles */}
   {activePoints.map((point, i) => (
     <Circle
       key={i}
       x={point.x}
       y={point.y}
       radius={i === 0 ? 8 : 5} // Larger first point
       fill={i === 0 ? '#10B981' : '#3B82F6'}
       stroke="#fff"
       strokeWidth={2}
     />
   ))}
   ```

7. **Implement keyboard shortcuts**
   ```typescript
   // src/hooks/useKeyboardShortcuts.ts
   useEffect(() => {
     const handleKeyDown = (e: KeyboardEvent) => {
       if (e.key === 'Escape') {
         dispatch({ type: 'CANCEL_DRAWING' });
       }
       if (e.ctrlKey && e.key === 'z') {
         e.preventDefault();
         dispatch({ type: 'UNDO' });
       }
       if (e.ctrlKey && e.key === 'y') {
         e.preventDefault();
         dispatch({ type: 'REDO' });
       }
       if (e.key === 'Delete' && state.selectedId) {
         dispatch({ type: 'DELETE_POLYGON', id: state.selectedId });
       }
     };
     window.addEventListener('keydown', handleKeyDown);
     return () => window.removeEventListener('keydown', handleKeyDown);
   }, [state.selectedId]);
   ```

8. **Implement undo/redo with history**
   ```typescript
   case 'CLOSE_POLYGON': {
     const newPolygon: Polygon = {
       id: uuidv4(),
       points: state.activePolygon!,
       tag: action.tag,
       color: getRandomColor(),
       closed: true
     };
     const newPolygons = [...state.polygons, newPolygon];
     return {
       ...state,
       polygons: newPolygons,
       activePolygon: null,
       history: [...state.history.slice(0, state.historyStep + 1), newPolygons],
       historyStep: state.historyStep + 1
     };
   }

   case 'UNDO':
     if (state.historyStep <= 0) return state;
     return {
       ...state,
       polygons: state.history[state.historyStep - 1],
       historyStep: state.historyStep - 1
     };
   ```

9. **Add visual cursor feedback**
   ```tsx
   <Stage
     style={{
       cursor: state.activePolygon ? 'crosshair' : 'default'
     }}
   >
   ```

10. **Create drawing controls toolbar**
    ```tsx
    // src/components/DrawingControls.tsx
    <div className="flex gap-2 p-2 bg-white rounded shadow">
      <button onClick={() => dispatch({ type: 'CANCEL_DRAWING' })}>
        Cancel (Esc)
      </button>
      <button onClick={() => dispatch({ type: 'UNDO' })}>
        Undo (Ctrl+Z)
      </button>
      <button onClick={() => dispatch({ type: 'REDO' })}>
        Redo (Ctrl+Y)
      </button>
    </div>
    ```

## Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| src/hooks/useAnnotationState.ts | Create | State reducer with history |
| src/hooks/useKeyboardShortcuts.ts | Create | Keyboard event handling |
| src/components/PolygonLayer.tsx | Create | Polygon rendering |
| src/components/DrawingControls.tsx | Create | Toolbar buttons |
| src/components/AnnotationCanvas.tsx | Modify | Add polygon layer |
| src/utils/geometry.ts | Create | Point calculations |
| src/utils/colors.ts | Create | Random color generation |
| src/types/annotation.ts | Modify | Add state types |

## Success Criteria

- [ ] Click adds points to active polygon
- [ ] Points connected by dashed line while drawing
- [ ] First point visually distinct (larger, green)
- [ ] Clicking first point closes polygon
- [ ] Escape key cancels current drawing
- [ ] Completed polygons filled with semi-transparent color
- [ ] Ctrl+Z undoes last action
- [ ] Ctrl+Y redoes undone action
- [ ] Delete key removes selected polygon
- [ ] Cursor changes to crosshair while drawing

## Next Phase

[Phase 04: Tagging System](./phase-04-tagging-system.md)
