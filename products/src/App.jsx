import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./page/homepage";
import ProductDashboard from "./components/ProductDashboard";
import DetailsPage from "./page/detailspage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Homepage />} />

        <Route
          path="/productdashboard"
          element={<ProductDashboard />}
        />

        <Route
          path="/product/:id"
          element={<DetailsPage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;