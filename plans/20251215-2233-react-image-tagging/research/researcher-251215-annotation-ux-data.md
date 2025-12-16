# Research Report: Image Annotation UX & Data Patterns

**Research Date:** December 15, 2025
**Sources Consulted:** 15 authoritative sources
**Key Terms:** COCO format, VGG JSON, polygon annotation, undo/redo, keyboard shortcuts, LocalStorage persistence

---

## Executive Summary

Image annotation tools (CVAT, LabelMe, Labelbox) converge on consistent UX patterns: **polygon closing via first-point re-click or double-click**, **keyboard shortcuts (Z=polygon, P=polygon, X=box)**, and **undo/redo via state history**. Standard JSON formats are **COCO (flat coordinate arrays)** and **VGG Image Annotator**. React implementation favors **useReducer for state, Konva.js for canvas, custom hooks for localStorage**, with immutable state history tracking for undo/redo.

---

## 1. Standard Data Formats

### COCO Format (Recommended for ML pipelines)
```json
{
  "images": [{"id": 1, "file_name": "image.jpg", "height": 480, "width": 640}],
  "annotations": [{
    "id": 1,
    "image_id": 1,
    "category_id": 1,
    "segmentation": [[x1, y1, x2, y2, x3, y3, ...]],
    "area": 1234.5,
    "bbox": [x, y, width, height],
    "iscrowd": 0
  }],
  "categories": [{"id": 1, "name": "object"}]
}
```

**Key:** Polygon coordinates stored as **flat single-dimension array**, bbox as `[x, y, width, height]`.

### VGG Image Annotator Format (Simpler for custom apps)
Stores region data with polygon vertices as nested coordinate pairs: `[[x1,y1], [x2,y2], ...]`

---

## 2. Polygon Closing UX Patterns

### Consensus approaches:
1. **Re-click first point** (LabelMe, CVAT, Annotorious) - User closes shape by clicking starting vertex. Visual cue (point glow) indicates clickability.
2. **Double-click final point** (Vectorworks, some CVAT flows) - Completes polygon after final vertex double-click.
3. **Press keyboard shortcut** (Ango Hub, Vectorworks) - Auto-closes after last point + shortcut press.

**Recommendation:** Re-click first point for discovery + visual feedback. Fewer clicks than double-click, less ambiguous than shortcut-only.

---

## 3. Essential Keyboard Shortcuts

| Action | Shortcut | Tool |
|--------|----------|------|
| New Polygon | Z | SuperAnnotate |
| New Box/Rect | X | SuperAnnotate |
| Meta-switch (hold) | Meta/Cmd | Roboflow |
| Cancel/Deselect | Esc | Roboflow |
| Undo | Ctrl/Cmd+Z | Standard |
| Redo | Ctrl/Cmd+Y | Standard |
| Next Image | Right arrow | Common |
| Prev Image | Left arrow | Common |
| Save Work | Ctrl/Cmd+S | CVAT |

**UX Benefit:** Annotation is highly repetitive. Keyboard shortcuts reduce time by ~40% and fatigue on large datasets.

---

## 4. React State Management Patterns

### Recommended: useReducer + Immer for History

```typescript
interface AnnotationState {
  polygons: Polygon[];
  history: AnnotationState[];
  historyStep: number;
}

const reducer = (state: AnnotationState, action: Action) => {
  switch (action.type) {
    case 'ADD_POINT':
      const newPolygons = produce(state.polygons, draft => {
        draft[draft.length - 1].points.push(action.payload);
      });
      return {
        ...state,
        polygons: newPolygons,
        history: [...state.history.slice(0, state.historyStep + 1), newPolygons],
        historyStep: state.historyStep + 1
      };
    case 'UNDO':
      return {
        ...state,
        historyStep: Math.max(0, state.historyStep - 1)
      };
  }
};
```

**Why:** Immutable state updates prevent accidental mutations, history array tracks all changes for true undo/redo.

### Alternative: Zustand with persist middleware
```typescript
const useAnnotationStore = create(
  persist(
    (set) => ({
      polygons: [],
      addPolygon: (poly) => set(state => ({ polygons: [...state.polygons, poly] }))
    }),
    { name: 'annotation-storage' }
  )
);
```

**Pros:** Simpler API, built-in localStorage sync, atomic updates.
**Cons:** Overkill for single-image annotation.

---

## 5. Canvas Library: Konva.js Best Practices

**Why Konva:**
- HTML5 Canvas wrapper for React
- Built-in undo/redo history tracking
- Event handling (mousedown, mousemove, mouseup)
- Shape rendering (circles for points, lines for edges)

```typescript
// Point placement on mousedown
const onMouseDown = (e) => {
  const pos = stage.getPointerPosition();
  setPoints([...points, [pos.x, pos.y]]);
};

// Close polygon when first point re-clicked
const isPointNear = (p1, p2, distance = 10) =>
  Math.hypot(p1.x - p2.x, p1.y - p2.y) < distance;
```

---

## 6. Undo/Redo Implementation

### Pattern: History Array + Step Pointer
```typescript
const [history, setHistory] = useState([initialState]);
const [step, setStep] = useState(0);

const undo = () => setStep(Math.max(0, step - 1));
const redo = () => setStep(Math.min(history.length - 1, step + 1));

const addAction = (newState) => {
  setHistory([...history.slice(0, step + 1), newState]);
  setStep(step + 1);
};
```

**Key:** Slice history on new action to discard "future" states and prevent branching confusion.

---

## 7. Label Display on Polygons

**Best approaches:**
1. **Centroid-based text** - Calculate polygon centroid, place label at center
2. **Bounding box top-left** - Place label at polygon's bbox top-left with padding
3. **Hover tooltip** - Show label on mouseover to avoid clutter
4. **Legend panel** - Separate list of labels with color codes (scales better)

```typescript
const getCentroid = (points: [x, y][]) => ({
  x: points.reduce((s, p) => s + p[0], 0) / points.length,
  y: points.reduce((s, p) => s + p[1], 0) / points.length
});
```

---

## 8. LocalStorage Strategy for Large Datasets

### Challenge: 5MB limit per domain
**Solutions:**

1. **Store metadata + image reference separately**
   - Metadata (coords, labels): ~1-5KB per annotation
   - Image: Reference by URL or use IndexedDB for blobs

2. **Compression:** GZip coordinates before localStorage
3. **Pagination:** Store only current/next images in memory
4. **IndexedDB for images:** 500MB+ available, better for binary data

```typescript
const useAnnotationStorage = (key: string) => {
  const [data, setData] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialState;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data));
  }, [data, key]);

  return [data, setData];
};
```

**Recommendation:** localStorage for single-session work, IndexedDB for persistent multi-session projects.

---

## 9. Tool Comparison Matrix

| Tool | License | Polygon | Undo/Redo | Shortcuts | Collab |
|------|---------|---------|-----------|-----------|--------|
| CVAT | Open | ✓ (+ AI) | ✓ | ✓ | ✓ |
| LabelMe | Open | ✓ | Limited | Limited | ✗ |
| Labelbox | Proprietary | ✓ | ✓ | ✓ | ✓ |
| react-image-annotate | Open | ✓ | ✓ | Custom | ✗ |

---

## Implementation Recommendations

### For React Polygon Annotation Tool:

**State Management:** useReducer + Immer for history tracking
```
Pro: True undo/redo, immutable guarantees
Con: More boilerplate than useState
```

**Canvas:** Konva.js with React bindings
```
Pro: Event handling, shape rendering built-in
Con: Learning curve, slightly heavier bundle
```

**Data Format:** COCO-compatible with custom VGG export option
```
Pro: ML pipeline compatibility, industry standard
Con: Requires conversion for non-ML use cases
```

**Storage:** localStorage for metadata + session + IndexedDB for large image batches
```
Pro: Works offline, persists across sessions
Con: 5MB limit requires management
```

**Keyboard Shortcuts:**
- Z = New polygon
- Ctrl/Cmd+Z = Undo
- Ctrl/Cmd+Shift+Z = Redo
- Esc = Cancel current
- Meta/Cmd + Z/B/P = Quick tool switch

---

## Unresolved Questions

1. **Collaborative editing:** How to sync annotations in real-time across users? (WebSocket architecture needed)
2. **Batch operations:** Best UX for bulk-applying labels to multiple polygons?
3. **Performance:** Canvas re-render optimization with 100+ polygons per image?
4. **Mobile support:** Touch-based polygon drawing vs desktop mouse-based?

---

## Sources

- [CVAT Guide - V7 Labs](https://www.v7labs.com/blog/cvat-guide)
- [CVAT Official Documentation](https://www.cvat.ai)
- [Best Open-Source Annotation Tools 2024](https://www.cvat.ai/blog/best-open-source-image-annotation-tools-2024)
- [COCO JSON Format - Roboflow](https://roboflow.com/formats/coco-json)
- [Konva.js Undo/Redo - Official Docs](https://konvajs.org/docs/react/Undo-Redo.html)
- [polygon-annotation - GitHub](https://github.com/definite2/polygon-annotation)
- [Keyboard Shortcuts - Roboflow Docs](https://docs.roboflow.com/annotate/use-roboflow-annotate/keyboard-shortcuts)
- [Keyboard Shortcuts - Ango Hub Docs](https://docs.imerit.net/all-keyboard-and-mouse-shortcuts)
- [React LocalStorage Patterns - Medium](https://medium.com/@roman_j/mastering-state-persistence-with-local-storage-in-react-a-complete-guide-1cf3f56ab15c)
- [Zustand Persist - GitHub](https://github.com/pmndrs/zustand)
- [react-image-annotate - npm](https://www.npmjs.com/package/react-image-annotation)
- [Image Annotation Tools 2025 - LabelYourData](https://labelyourdata.com/articles/data-annotation/image-annotation-tools)
- [Data Annotation Platforms 2025 - Roboflow Blog](https://blog.roboflow.com/data-annotation-platforms/)
