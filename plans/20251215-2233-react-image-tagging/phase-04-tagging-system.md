# Phase 04: Tagging System

## Context

- **Parent Plan**: [plan.md](./plan.md)
- **Dependencies**: [Phase 03](./phase-03-polygon-drawing.md) completed
- **Related Docs**: [Annotation UX Research](./research/researcher-251215-annotation-ux-data.md)

## Overview

- **Date**: 2025-12-15
- **Priority**: High
- **Status**: Pending
- **Estimated Complexity**: Medium

## Requirements

1. Tag input popup after polygon closes
2. Display tag labels on canvas (centroid position)
3. Sidebar list of all tags
4. Edit tag by selecting polygon
5. Delete tag/polygon functionality
6. Tag color association

## Architecture

```
components/
├── TagInput.tsx              # Tag input modal/popup
├── TagList.tsx               # Sidebar tag management
├── TagLabel.tsx              # Canvas label display
├── PolygonLayer.tsx          # Updated with labels

hooks/
├── useAnnotationState.ts     # Add tag actions
```

**UI Layout**:
```
+------------------------------------------+
| Header: Image Tagging Tool               |
+------------------------------------------+
|              |                           |
|   Sidebar    |      Canvas               |
|   (TagList)  |   (Image + Polygons       |
|              |    + Tag Labels)          |
|   - Tag 1    |                           |
|   - Tag 2    |      [TagInput Popup]     |
|   - Tag 3    |                           |
|              |                           |
+------------------------------------------+
```

## Implementation Steps

1. **Create TagInput component**
   ```tsx
   // src/components/TagInput.tsx
   interface TagInputProps {
     position: { x: number; y: number };
     onSubmit: (tag: string) => void;
     onCancel: () => void;
     initialValue?: string;
   }

   function TagInput({ position, onSubmit, onCancel, initialValue = '' }: TagInputProps) {
     const [value, setValue] = useState(initialValue);
     const inputRef = useRef<HTMLInputElement>(null);

     useEffect(() => {
       inputRef.current?.focus();
     }, []);

     const handleSubmit = (e: React.FormEvent) => {
       e.preventDefault();
       if (value.trim()) {
         onSubmit(value.trim());
       }
     };

     return (
       <div
         className="absolute bg-white rounded shadow-lg p-3 z-50"
         style={{ left: position.x, top: position.y }}
       >
         <form onSubmit={handleSubmit}>
           <input
             ref={inputRef}
             type="text"
             value={value}
             onChange={(e) => setValue(e.target.value)}
             placeholder="Enter tag name..."
             className="border rounded px-2 py-1 text-sm"
             onKeyDown={(e) => e.key === 'Escape' && onCancel()}
           />
           <div className="flex gap-2 mt-2">
             <button type="submit" className="btn-primary text-xs">
               Save
             </button>
             <button type="button" onClick={onCancel} className="btn-secondary text-xs">
               Cancel
             </button>
           </div>
         </form>
       </div>
     );
   }
   ```

2. **Update reducer for tag operations**
   ```typescript
   type Action =
     | // ... existing actions
     | { type: 'SET_TAG'; id: string; tag: string }
     | { type: 'UPDATE_TAG'; id: string; tag: string };

   case 'CLOSE_POLYGON': {
     // Create polygon with empty tag, show TagInput
     return {
       ...state,
       pendingTagPolygonId: newPolygon.id, // Track which polygon needs tag
       // ...
     };
   }

   case 'SET_TAG': {
     const updated = state.polygons.map(p =>
       p.id === action.id ? { ...p, tag: action.tag } : p
     );
     return {
       ...state,
       polygons: updated,
       pendingTagPolygonId: null,
       // Update history
     };
   }
   ```

3. **Create TagLabel component for canvas**
   ```tsx
   // src/components/TagLabel.tsx
   import { Text, Label, Tag } from 'react-konva';

   interface TagLabelProps {
     text: string;
     position: Point;
     color: string;
   }

   function TagLabel({ text, position, color }: TagLabelProps) {
     return (
       <Label x={position.x} y={position.y}>
         <Tag
           fill={color}
           cornerRadius={3}
           pointerDirection="down"
           pointerWidth={6}
           pointerHeight={4}
         />
         <Text
           text={text}
           fontSize={12}
           fontFamily="sans-serif"
           fill="#fff"
           padding={4}
         />
       </Label>
     );
   }
   ```

4. **Update PolygonLayer with labels**
   ```tsx
   // In PolygonLayer.tsx
   {polygons.map(polygon => {
     const centroid = getPolygonCentroid(polygon.points);
     return (
       <Group key={polygon.id}>
         <Line
           points={polygon.points.flatMap(p => [p.x, p.y])}
           stroke={polygon.color}
           fill={polygon.color + '40'}
           closed
           onClick={() => onSelect(polygon.id)}
         />
         {polygon.tag && (
           <TagLabel
             text={polygon.tag}
             position={centroid}
             color={polygon.color}
           />
         )}
       </Group>
     );
   })}
   ```

5. **Create TagList sidebar component**
   ```tsx
   // src/components/TagList.tsx
   interface TagListProps {
     polygons: Polygon[];
     selectedId: string | null;
     onSelect: (id: string) => void;
     onDelete: (id: string) => void;
     onEdit: (id: string) => void;
   }

   function TagList({ polygons, selectedId, onSelect, onDelete, onEdit }: TagListProps) {
     return (
       <div className="w-64 bg-white border-r h-full overflow-y-auto">
         <h2 className="p-3 font-semibold border-b">Tags ({polygons.length})</h2>
         <ul>
           {polygons.map(polygon => (
             <li
               key={polygon.id}
               className={`p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50
                 ${selectedId === polygon.id ? 'bg-blue-50' : ''}`}
               onClick={() => onSelect(polygon.id)}
             >
               <div className="flex items-center gap-2">
                 <span
                   className="w-4 h-4 rounded"
                   style={{ backgroundColor: polygon.color }}
                 />
                 <span>{polygon.tag || 'Unnamed'}</span>
               </div>
               <div className="flex gap-1">
                 <button
                   onClick={(e) => { e.stopPropagation(); onEdit(polygon.id); }}
                   className="text-gray-500 hover:text-blue-600"
                 >
                   Edit
                 </button>
                 <button
                   onClick={(e) => { e.stopPropagation(); onDelete(polygon.id); }}
                   className="text-gray-500 hover:text-red-600"
                 >
                   Delete
                 </button>
               </div>
             </li>
           ))}
         </ul>
         {polygons.length === 0 && (
           <p className="p-3 text-gray-500 text-sm">
             No tags yet. Draw a polygon to add one.
           </p>
         )}
       </div>
     );
   }
   ```

6. **Update App layout with sidebar**
   ```tsx
   function App() {
     return (
       <div className="flex flex-col h-screen">
         <header className="bg-white shadow p-4">
           <h1 className="text-xl font-bold">Image Tagging Tool</h1>
         </header>
         <div className="flex flex-1 overflow-hidden">
           <TagList
             polygons={state.polygons}
             selectedId={state.selectedId}
             onSelect={(id) => dispatch({ type: 'SELECT_POLYGON', id })}
             onDelete={(id) => dispatch({ type: 'DELETE_POLYGON', id })}
             onEdit={handleEditTag}
           />
           <main className="flex-1 relative">
             <AnnotationCanvas {...canvasProps} />
             {state.pendingTagPolygonId && (
               <TagInput
                 position={getTagInputPosition()}
                 onSubmit={(tag) => dispatch({ type: 'SET_TAG', id: state.pendingTagPolygonId, tag })}
                 onCancel={() => dispatch({ type: 'CANCEL_TAG_INPUT' })}
               />
             )}
           </main>
         </div>
       </div>
     );
   }
   ```

7. **Implement edit mode**
   ```typescript
   const handleEditTag = (id: string) => {
     setEditingPolygonId(id);
     // Show TagInput with existing value
   };
   ```

8. **Add visual highlight for selected polygon**
   ```tsx
   <Line
     // ...existing props
     stroke={selectedId === polygon.id ? '#3B82F6' : polygon.color}
     strokeWidth={selectedId === polygon.id ? 3 : 2}
   />
   ```

## Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| src/components/TagInput.tsx | Create | Tag input popup |
| src/components/TagList.tsx | Create | Sidebar tag list |
| src/components/TagLabel.tsx | Create | Canvas tag label |
| src/components/PolygonLayer.tsx | Modify | Add label rendering |
| src/hooks/useAnnotationState.ts | Modify | Add tag actions |
| src/App.tsx | Modify | Add sidebar layout |
| src/index.css | Modify | Add button styles |

## Success Criteria

- [ ] Tag input appears after polygon closes
- [ ] Enter submits tag, Escape cancels
- [ ] Tag displayed at polygon centroid
- [ ] Sidebar shows all polygons with tags
- [ ] Clicking sidebar item selects polygon
- [ ] Edit button allows tag modification
- [ ] Delete button removes polygon
- [ ] Selected polygon visually highlighted
- [ ] Color indicator matches polygon color

## Next Phase

[Phase 05: Persistence & Export](./phase-05-persistence-export.md)
