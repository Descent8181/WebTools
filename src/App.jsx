import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";

import Home from "./pages/Home.jsx";
import Base64Tool from "./pages/Base64Tool.jsx";
import JSONFormatter from "./pages/JSONFormatter.jsx"; // 추가

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/base64" element={<Base64Tool />} />
        <Route path="/json" element={<JSONFormatter />} /> {/* 추가 */}
      </Routes>
    </Layout>
  );
}