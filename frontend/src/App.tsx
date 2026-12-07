import { BrowserRouter, Route, Routes } from "react-router-dom";
import FavoritesProvider from "./favorites/FavoritesProvider";
import ApartmentList from "./pages/ApartmentList";
import ApartmentDetail from "./pages/ApartmentDetail";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ApartmentList />} />
          <Route path="/leilighet/:id" element={<ApartmentDetail />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
