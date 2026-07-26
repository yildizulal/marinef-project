import { Route, Routes } from "react-router";

import Preloader from "./components/common/Preloader";
import Navbar from "./components/navigation/Navbar";
import HomePage from "./pages/HomePage";
import MedicalSystemsPage from "./pages/MedicalSystemsPage";
import MarineSystemsPage from "./pages/MarineSystemsPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <Preloader />
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/medical-sistemler"
          element={<MedicalSystemsPage />}
        />
        <Route
          path="/marine-sistemler"
          element={<MarineSystemsPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;