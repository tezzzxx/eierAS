import { BrowserRouter, Route, Routes } from "react-router-dom";
import ApartmentList from "./pages/ApartmentList";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ApartmentList />} />
      </Routes>
    </BrowserRouter>
  );
}
