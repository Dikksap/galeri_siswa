import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Gallery } from './components/Gallery';
import { CommentsSection } from './components/CommentsSection';
import { AdminPanel } from './components/AdminPanel';

function Home() {
  return (
    <div className="min-h-screen">
      <Gallery />
      <CommentsSection />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
