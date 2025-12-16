import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage, HotspotEditorPage } from './pages';

/**
 * App root - Router entry point
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/hotspot" element={<HotspotEditorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
