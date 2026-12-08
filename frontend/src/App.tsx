import { BrowserRouter, Route, Routes } from "react-router-dom";
import FavoritesProvider from "./favorites/FavoritesProvider";
import Start from "./pages/Start";
import ApartmentList from "./pages/ApartmentList";
import ApartmentDetail from "./pages/ApartmentDetail";
import ComparePage from "./pages/ComparePage";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/boliger" element={<ApartmentList />} />
          <Route path="/leilighet/:id" element={<ApartmentDetail />} />
          <Route path="/sammenlign" element={<ComparePage />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
