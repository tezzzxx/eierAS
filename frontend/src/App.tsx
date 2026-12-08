import { BrowserRouter, Route, Routes } from "react-router-dom";
import FavoritesProvider from "./favorites/FavoritesProvider";
import Layout from "./components/Layout";
import ApartmentList from "./pages/ApartmentList";
import ApartmentDetail from "./pages/ApartmentDetail";
import ComparePage from "./pages/ComparePage";
import WhyCheaper from "./pages/WhyCheaper";
import Favorites from "./pages/Favorites";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<ApartmentList />} />
            <Route path="/leilighet/:id" element={<ApartmentDetail />} />
            <Route path="/leilighet/:id/hvorfor" element={<WhyCheaper />} />
            <Route path="/hvorfor" element={<WhyCheaper />} />
            <Route path="/favoritter" element={<Favorites />} />
            <Route path="/sammenlign" element={<ComparePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
