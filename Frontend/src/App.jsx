import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Apply from "./pages/Apply";
import Application from "./pages/Application";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/apply/:id" element={<Apply />} />
      <Route path="/application" element={<Application />} />
    </Routes>
  );
};

export default App;
