import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Anggota from './pages/Anggota';
import Proker from './pages/Proker';
import Galeri from './pages/Galeri';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="anggota" element={<Anggota />} />
          <Route path="proker" element={<Proker />} />
          <Route path="galeri" element={<Galeri />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
