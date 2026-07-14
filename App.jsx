import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CompanySite from "./pages/CompanySite";
import LeadershipPortal from "./pages/LeadershipPortal";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CompanySite />} />
        <Route path="/leadership/*" element={<LeadershipPortal />} />
      </Routes>
    </BrowserRouter>
  );
}
