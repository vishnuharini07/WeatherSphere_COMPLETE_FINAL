import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { WeatherProvider } from "./context/WeatherContext";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";

import "./App.css";

import Home from "./pages/Home";
import Forecast from "./pages/Forecast";
import MapPage from "./pages/MapPage";
import AirQuality from "./pages/AirQuality";
import Compare from "./pages/Compare";
import About from "./pages/About";

export default function App() {
  return (
    <BrowserRouter>
      <WeatherProvider>

        <div className="app-shell">

          <Navbar />

          <SearchBar />

          <Loading />

          <ErrorMessage />

          <main className="page-container">

            <Routes>

              <Route
                path="/"
                element={<Home />}
              />

              <Route
                path="/forecast"
                element={<Forecast />}
              />

              <Route
                path="/map"
                element={<MapPage />}
              />

              <Route
                path="/air-quality"
                element={<AirQuality />}
              />

              <Route
                path="/compare"
                element={<Compare />}
              />

              <Route
                path="/about"
                element={<About />}
              />

            </Routes>

          </main>

          <footer className="footer">

            <strong>WEATHERSPHERE</strong>

            <span>
              LIVE GLOBAL WEATHER
            </span>

            <small>
              Weather data by Open-Meteo ·
              Map data © OpenStreetMap contributors
            </small>

          </footer>

        </div>

      </WeatherProvider>
    </BrowserRouter>
  );
}