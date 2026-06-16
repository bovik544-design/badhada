import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Lock, ShieldCheck, User, Upload, Ticket } from 'lucide-react';

export default function RaffleApp() {
  // --- STATE MANAGEMENT ---
  const [slots, setSlots] = useState(() => {
    const saved = localStorage.getItem('raffle_slots');
    if (saved) return JSON.parse(saved);
    // Initialize 100 empty slots
    return Array.from({ length: 100 }, (_, i) => ({
      number: i + 1,
      status: 'available', // available, pending, confirmed
      user: null,
      screenshot: null
    }));
  });

  const [selectedNumber, setSelectedNumber] = useState(null);
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [screenshot, setScreenshot] = useState('');
  
  // Admin State
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  const [winner, setWinner] = useState(null);

  // Sync to localStorage whenever slots change
  useEffect(() => {
    localStorage.setItem('raffle_slots', JSON.stringify(slots));
  }, [slots]);

  // --- USER HANDLERS ---
  const handleSlotClick = (slot) => {
    if (slot.status === 'available') {
      setSelectedNumber(slot.number);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result); // Stores image as base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePurchaseSubmit = (e) => {
    e.preventDefault();
    if (!username || !phone || !screenshot || !selectedNumber) {
      alert("Please fill all fields and upload a payment receipt screenshot!");
      return;
    }

    setSlots(prev => prev.map(slot => {
      if (slot.number === selectedNumber) {
        return {
          ...slot,
          status: 'pending',
          user: { name: username, phone: phone },
          screenshot: screenshot
        };
      }
      return slot;
    }));

    // Reset Form
    setSelectedNumber(null);
    setUsername('');
    setPhone('');
    setScreenshot('');
    alert(`Number ${selectedNumber} submitted successfully! Waiting for admin approval.`);
  };

  // --- ADMIN HANDLERS ---
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'badho') {
      setIsAdmin(true);
      setAdminError('');
    } else {
      setAdminError('Incorrect Password!');
    }
  };

  const handleApprove = (number) => {
    setSlots(prev => prev.map(slot => 
      slot.number === number ? { ...slot, status: 'confirmed' } : slot
    ));
  };

  const handleDecline = (number) => {
    if (window.confirm(`Are you sure you want to decline and free up number ${number}?`)) {
      setSlots(prev => prev.map(slot => 
        slot.number === number ? { number: slot.number, status: 'available', user: null, screenshot: null } : slot
      ));
    }
  };

  const handleDrawWinner = () => {
    const confirmedSlots = slots.filter(s => s.status === 'confirmed');
    if (confirmedSlots.length === 0) {
      alert("No confirmed spots to draw from!");
      return;
    }
    const randomIndex = Math.floor(Math.random() * confirmedSlots.length);
    setWinner(confirmedSlots[randomIndex]);
  };

  const handleResetSystem = () => {
    if (window.confirm("CRITICAL: Reset entire system? All entries will be deleted.")) {
      const freshSlots = Array.from({ length: 100 }, (_, i) => ({
        number: i + 1,
        status: 'available',
        user: null,
        screenshot: null
      }));
      setSlots(freshSlots);
      setWinner(null);
    }
  };

  // --- STATS ---
  const countAvailable = slots.filter(s => s.status === 'available').length;
  const countPending = slots.filter(s => s.status === 'pending').length;
  const countConfirmed = slots.filter(s => s.status === 'confirmed').length;

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans pb-12">
      {/* Header Banner */}
      <header className="bg-indigo-600 text-white shadow-md p-6 mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-2">
            <Ticket className="w-8 h-8" /> 1-100 Premium Raffle
          </h1>
          <p className="text-indigo-200 mt-1">Pick your numbers, upload receipt, win big!</p>
        </div>
        <button 
          onClick={() => setIsAdmin(!isAdmin)} 
          className="bg-indigo-800 hover:bg-indigo-900 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
        >
          {isAdmin ? <User className="w-4 h-4"/> : <Lock className="w-4 h-4"/>}
          {isAdmin ? "Switch to User View" : "Admin Panel"}
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-4">
        {/* WINNER ALERT ACCORDION */}
        {winner && (
          <div className="bg-yellow-100 border-2 border-yellow-400 text-yellow-900 p-6 rounded-xl mb-8 text-center animate-bounce">
            <h2 className="text-3xl font-black">🎉 WE HAVE A WINNER! 🎉</h2>
            <p className="text-xl mt-2">Ticket Number: <span className="font-bold text-2xl text-indigo-700">#{winner.number}</span></p>
            <p className="text-md">Winner Name: <strong>{winner.user?.name}</strong> | Phone: {winner.user?.phone}</p>
          </div>
        )}

        {/* ========================================================= */}
        {/* USER VIEW                            */}
        {/* ========================================================= */}
        {!isAdmin ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Grid display (Left/Center 2 Columns) */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                Select Your Desired Numbers
              </h2>
              <div className="flex gap-4 mb-6 text-sm">
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-gray-200 rounded border block"></span> Available ({countAvailable})</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-amber-400 rounded block"></span> Pending ({countPending})</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-emerald-500 rounded block"></span> Taken ({countConfirmed})</span>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {slots.map((slot) => {
                  let bgColor = "bg-gray-200 hover:bg-indigo-200 cursor-pointer text-gray-700";
                  if (slot.status === 'pending') bgColor = "bg-amber-400 text-amber-950 cursor-not-allowed opacity-80";
                  if (slot.status === 'confirmed') bgColor = "bg-emerald-500 text-white cursor-not-allowed";
                  if (selectedNumber === slot.number) bgColor = "bg-indigo-600 text-white ring-4 ring-indigo-300";

                  return (
                    <button
                      key={slot.number}
                      disabled={slot.status !== 'available'}
                      onClick={() => handleSlotClick(slot)}
                      className={`h-12 font-bold rounded-lg transition-all flex items-center justify-center ${bgColor}`}
                    >
                      {slot.number}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sidebar Form (Right Column) */}
            <div className="bg-white p-6 rounded-2xl shadow h-fit">
              {selectedNumber ? (
                <form onSubmit={handlePurchaseSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-indigo-600 border-b pb-2">
                    Booking Ticket: #{selectedNumber}
                  </h3>
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name</label>
                    <input 
                      type="text" required value={username} 
                      onChange={e => setUsername(e.target.value)}
                      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number</label>
                    <input 
                      type="tel" required value={phone} 
                      onChange={e => setPhone(e.target.value)}
                      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="+123456789"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 flex items-center gap-1">
                      <Upload className="w-4 h-4"/> Payment Screenshot
                    </label>
                    <input 
                      type="file" accept="image/*" required 
                      onChange={handleFileChange}
                      className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                  </div>
                  {screenshot && (
                    <div className="mt-2 border rounded p-1 bg-gray-50">
                      <p className="text-xs text-gray-400 mb-1">Preview:</p>
                      <img src={screenshot} alt="Receipt preview" className="max-h-32 mx-auto object-contain rounded" />
                    </div>
                  )}
                  <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg font-bold transition">
                    Submit Order for Verification
                  </button>
                </form>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <Ticket className="w-12 h-12 mx-auto mb-2 opacity-40" />
                  <p>Click any available number on the grid to start purchase verification</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          
          // =========================================================
          //                     ADMIN VIEW                           
          // =========================================================
          <div className="bg-white p-6 rounded-2xl shadow">
            
            {/* Admin Authentication Gate */}
            {!isAdmin ? null : adminPassword !== 'badho' ? (
              <div className="max-w-md mx-auto py-12">
                <form onSubmit={handleAdminLogin} className="space-y-4 border p-6 rounded-xl bg-gray-50">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-red-600">
                    <ShieldCheck /> Admin Gate Verification
                  </h3>
                  <div>
                    <label className="block text-sm font-medium mb-1">Enter Admin Password</label>
                    <input 
                      type="password" value={adminPassword}
                      onChange={e => setAdminPassword(e.target.value)}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                  {adminError && <p className="text-red-500 text-sm font-semibold">{adminError}</p>}
                  <button type="submit" className="w-full bg-red-600 text-white p-2 rounded-lg font-bold">
                    Unlock Admin Area
                  </button>
                </form>
              </div>
            ) : (
              // Authenticated Dashboard Panel
              <div>
                <div className="flex flex-col md:flex-row justify-between border-b pb-4 mb-6 gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-red-600 flex items-center gap-2">
                      <ShieldCheck /> Admin Command Center
                    </h2>
                    <p className="text-sm text-gray-500">System Lock Active (Password: badho)</p>
                  </div>
                  
                  {/* Global Operations Controls */}
                  <div className="flex gap-2">
                    <button 
                      onClick={handleDrawWinner}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-6 py-2 rounded-lg transition shadow"
                    >
                      🎰 Draw Random Winner
                    </button>
                    <button 
                      onClick={handleResetSystem}
                      className="bg-gray-700 hover:bg-red-600 text-white font-bold px-4 py-2 rounded-lg transition"
                    >
                      Reset System
                    </button>
                  </div>
                </div>

                {/* Grid Progress Snapshot */}
                <div className="grid grid-cols-3 gap-4 mb-8 text-center font-bold">
                  <div className="bg-gray-100 p-3 rounded-lg"><p className="text-sm text-gray-500">Available</p><p className="text-xl">{countAvailable}</p></div>
                  <div className="bg-amber-100 text-amber-800 p-3 rounded-lg"><p className="text-sm text-amber-600">Awaiting Verification</p><p className="text-xl">{countPending}</p></div>
                  <div className="bg-emerald-100 text-emerald-800 p-3 rounded-lg"><p className="text-sm text-emerald-600">Approved Sold Out</p><p className="text-xl">{countConfirmed}</p></div>
                </div>

                {/* Verification Queued Items Requests */}
                <h3 className="text-lg font-bold mb-4 text-gray-700 border-l-4 border-amber-500 pl-2">
                  Incoming Approvals Queue ({countPending})
                </h3>

                {countPending === 0 ? (
                  <p className="text-gray-400 text-center py-8 bg-gray-50 rounded-xl border border-dashed">
                    No open ticket requests to verify at this second.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {slots.filter(s => s.status === 'pending').map((slot) => (
                      <div key={slot.number} className="border border-amber-200 bg-amber-50/40 rounded-xl p-4 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="bg-indigo-600 text-white px-3 py-1 rounded-full font-black text-sm">
                              Ticket #{slot.number}
                            </span>
                            <span className="text-xs bg-amber-200 text-amber-800 font-bold px-2 py-0.5 rounded">
                              Pending Verification
                            </span>
                          </div>
                          <div className="space-y-1 text-sm mb-4">
                            <p><strong>User:</strong> {slot.user?.name}</p>
                            <p><strong>Phone:</strong> {slot.user?.phone}</p>
                          </div>
                          <div className="mb-4">
                            <p className="text-xs font-semibold text-gray-400 mb-1">Receipt Screenshot:</p>
                            <img 
                              src={slot.screenshot} 
                              alt="Receipt" 
                              className="max-h-48 w-full object-contain bg-white rounded border shadow-inner cursor-zoom-in" 
                              onClick={() => window.open(slot.screenshot)}
                            />
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-2 border-t pt-3">
                          <button 
                            onClick={() => handleApprove(slot.number)}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-1 transition"
                          >
                            <CheckCircle className="w-4 h-4"/> Accept
                          </button>
                          <button 
                            onClick={() => handleDecline(slot.number)}
                            className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 py-2 rounded-lg font-bold flex items-center justify-center gap-1 transition"
                          >
                            <XCircle className="w-4 h-4"/> Decline
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
