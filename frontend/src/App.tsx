import { BrowserRouter, Route, Routes } from "react-router-dom";
import FavoritesProvider from "./favorites/FavoritesProvider";
import ApartmentList from "./pages/ApartmentList";
import ApartmentDetail from "./pages/ApartmentDetail";
import ComparePage from "./pages/ComparePage";
import WhyCheaper from "./pages/WhyCheaper";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ApartmentList />} />
          <Route path="/leilighet/:id" element={<ApartmentDetail />} />
          <Route path="/leilighet/:id/hvorfor" element={<WhyCheaper />} />
          <Route path="/sammenlign" element={<ComparePage />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
