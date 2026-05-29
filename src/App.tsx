import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import RoomsPage from './pages/RoomsPage';
import RoomDetail from './pages/RoomDetail';
import AmenitiesPage from './pages/AmenitiesPage';
import GalleryPage from './pages/GalleryPage';
import AttractionsPage from './pages/AttractionsPage';
import AttractionDetail from './pages/AttractionDetail';
import LocationPage from './pages/LocationPage';
import AreaGuide from './pages/AreaGuide';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="rooms" element={<RoomsPage />} />
          <Route path="rooms/:slug" element={<RoomDetail />} />
          <Route path="amenities" element={<AmenitiesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="attractions" element={<AttractionsPage />} />
          <Route path="attractions/:slug" element={<AttractionDetail />} />
          <Route path="area-guide" element={<AreaGuide />} />
          <Route path="location" element={<LocationPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
