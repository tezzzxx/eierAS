import { BrowserRouter, Route, Routes } from "react-router-dom";
import ApartmentList from "./pages/ApartmentList";
import ApartmentDetail from "./pages/ApartmentDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ApartmentList />} />
        <Route path="/leilighet/:id" element={<ApartmentDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
