import React, { lazy, Suspense, useState } from "react";
import { Route, Routes } from "react-router-dom";


const LandingPage = lazy(() => import("./Pages/LandingPage/LandingPage"));
const ThankyouPage = lazy(() => import("./Pages/ThankYouPage/ThankyouPage"));

const App = () => {
  return (
    <>
      <Suspense>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/ThankyouPage" element={<ThankyouPage />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
