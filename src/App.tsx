import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { Contacts } from './pages/Contacts';
import { Medical } from './pages/Medical';

function App() {

  // 🔴 SOS FUNCTION (New Feature Added)
  const handleSOS = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const message = `🚨 Emergency! I need help. My location: https://maps.google.com/?q=${lat},${lon}`;

      try {
        await fetch("http://localhost:5000/send-sos", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message }),
        });

        alert("SOS alert sent to emergency contacts!");
      } catch (error) {
        alert("Failed to send SOS");
        console.error(error);
      }
    });
  };

  return (
    <Router>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
        <div className="max-w-md mx-auto min-h-screen bg-white dark:bg-zinc-950 shadow-2xl relative">
          <Header />

          <main>
            <Routes>
              {/* 👇 Passing SOS function to Home */}
              <Route path="/" element={<Home onSOS={handleSOS} />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/medical" element={<Medical />} />
              <Route
                path="/settings"
                element={<div className="p-4 text-center text-zinc-500">Settings Coming Soon</div>}
              />
            </Routes>
          </main>

          <BottomNav />
        </div>
      </div>
    </Router>
  );
}

export default App;

