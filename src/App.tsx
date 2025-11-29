import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Studio } from './pages/Studio';
import { Stories } from './pages/Stories';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/studio" element={<Studio />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/" element={<Navigate to="/studio" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
