import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:serviceSlug" element={<ServicePage />} />
    </Routes>
  );
};

export default App;
