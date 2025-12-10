import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { LanguageProvider } from "@/contexts/languageContext";

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} /> {/* 确保所有路由都指向主页 */}
      </Routes>
    </LanguageProvider>
  );
}
