// ============================================================
//  HOTEL WEBSITE - FRONTEND (React + CSS)
//  This file contains the complete hotel website frontend.
//  It has 5 pages: Home, Rooms, Book, My Bookings, Contact
//  No external libraries needed — pure React + CSS-in-JS
// ============================================================
 
// FIX 12: Added React import — needed for React.Fragment usage
import React, { useState } from "react";
 
// ─── GLOBAL STYLES ───────────────────────────────────────────
// All CSS is written here inside a <style> tag
// We use CSS variables so colors are easy to change
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Nunito:wght@300;400;600&display=swap');
 
  /* ---------- CSS VARIABLES (easy to customize) ---------- */
  :root {
    --primary:   #2c6e49;   /* dark green  */
    --accent:    #f4a261;   /* warm orange */
    --light:     #fefae0;   /* cream white */
    --dark:      #1a1a2e;   /* deep navy   */
    --gray:      #6b7280;   /* text gray   */
    --white:     #ffffff;
    --shadow:    0 4px 20px rgba(0,0,0,0.12);
    --radius:    12px;
  }
 
  /* ---------- RESET ---------- */
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Nunito', sans-serif; background: var(--light); color: var(--dark); }
  button { cursor: pointer; font-family: 'Nunito', sans-serif; }
  input, select, textarea { font-family: 'Nunito', sans-serif; }
 
  /* ---------- NAVBAR ---------- */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 999;
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(10px);
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 40px; height: 70px;
  }
  .logo { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--primary); font-weight: 700; }
  .logo span { color: var(--accent); }
  .nav-links { display: flex; gap: 8px; }
  .nav-btn {
    background: none; border: none; padding: 8px 18px;
    font-size: 14px; font-weight: 600; border-radius: 8px;
    color: var(--gray); transition: all 0.2s;
  }
  .nav-btn:hover { background: var(--light); color: var(--primary); }
  .nav-btn.active { background: var(--primary); color: white; }
 
  /* ---------- BUTTONS ---------- */
  .btn {
    display: inline-block; padding: 12px 28px; border-radius: 8px;
    font-size: 14px; font-weight: 600; border: none; transition: all 0.25s;
    letter-spacing: 0.3px;
  }
  .btn-green  { background: var(--primary); color: white; }
  .btn-green:hover  { background: #245c3c; transform: translateY(-2px); box-shadow: var(--shadow); }
  .btn-orange { background: var(--accent);  color: white; }
  .btn-orange:hover { background: #e07b3a; transform: translateY(-2px); box-shadow: var(--shadow); }
  .btn-outline { background: transparent; border: 2px solid var(--primary); color: var(--primary); }
  .btn-outline:hover { background: var(--primary); color: white; }
 
  /* ---------- PAGE WRAPPER ---------- */
  .page { padding-top: 70px; min-height: 100vh; }
 
  /* ============================================================
     PAGE 1 — HOME
  ============================================================ */
 
  /* Hero Section */
  .hero {
    background: linear-gradient(135deg, #1a3c2e 0%, #2c6e49 50%, #3a8f61 100%);
    min-height: 92vh;
    display: flex; align-items: center; justify-content: center;
    text-align: center; padding: 60px 20px;
    position: relative; overflow: hidden;
  }
  /* Decorative circles behind hero text */
  .hero::before {
    content: ''; position: absolute;
    width: 600px; height: 600px; border-radius: 50%;
    background: rgba(244,162,97,0.08);
    top: -100px; right: -100px;
  }
  .hero::after {
    content: ''; position: absolute;
    width: 400px; height: 400px; border-radius: 50%;
    background: rgba(255,255,255,0.04);
    bottom: -80px; left: -80px;
  }
  .hero-content { position: relative; z-index: 2; max-width: 700px; animation: fadeUp 0.8s ease both; }
  .hero-badge { display: inline-block; background: rgba(244,162,97,0.2); color: var(--accent); border: 1px solid var(--accent); border-radius: 20px; padding: 6px 18px; font-size: 12px; font-weight: 600; letter-spacing: 1px; margin-bottom: 20px; text-transform: uppercase; }
  .hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(40px, 7vw, 72px); color: white; line-height: 1.15; margin-bottom: 20px; }
  .hero h1 em { color: var(--accent); font-style: italic; }
  .hero p { font-size: 17px; color: rgba(255,255,255,0.8); line-height: 1.8; margin-bottom: 36px; max-width: 500px; margin-left: auto; margin-right: auto; }
  .hero-buttons { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
 
  /* Quick Search Box */
  .search-box {
    background: white; border-radius: 16px;
    padding: 28px 32px; margin: -40px auto 0;
    max-width: 860px; position: relative; z-index: 10;
    box-shadow: 0 8px 40px rgba(0,0,0,0.15);
  }
  .search-box h3 { font-size: 16px; color: var(--gray); margin-bottom: 20px; font-weight: 600; }
  .search-fields { display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 12px; align-items: end; }
  .field-group label { display: block; font-size: 12px; font-weight: 700; color: var(--primary); letter-spacing: 0.5px; margin-bottom: 6px; text-transform: uppercase; }
  .field-group input, .field-group select {
    width: 100%; padding: 12px 14px; border: 2px solid #e5e7eb;
    border-radius: 8px; font-size: 14px; color: var(--dark);
    transition: border-color 0.2s; outline: none;
  }
  .field-group input:focus, .field-group select:focus { border-color: var(--primary); }
 
  /* Features Section */
  .features { padding: 80px 40px; max-width: 1100px; margin: 0 auto; }
  .section-label { text-align: center; font-size: 13px; font-weight: 700; color: var(--accent); letter-spacing: 2px; text-transform: uppercase; margin-bottom: 12px; }
  .section-title { text-align: center; font-family: 'Playfair Display', serif; font-size: clamp(28px, 4vw, 44px); color: var(--dark); margin-bottom: 12px; }
  .section-sub { text-align: center; color: var(--gray); font-size: 15px; max-width: 500px; margin: 0 auto 48px; line-height: 1.7; }
  .features-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 24px; }
  .feature-card {
    background: white; border-radius: var(--radius); padding: 28px 24px;
    text-align: center; box-shadow: var(--shadow);
    transition: transform 0.3s, box-shadow 0.3s;
    border-top: 4px solid var(--primary);
  }
  .feature-card:hover { transform: translateY(-6px); box-shadow: 0 12px 32px rgba(0,0,0,0.15); }
  .feature-icon { font-size: 40px; margin-bottom: 14px; }
  .feature-card h4 { font-size: 16px; font-weight: 700; color: var(--dark); margin-bottom: 8px; }
  .feature-card p { font-size: 13px; color: var(--gray); line-height: 1.6; }
 
  /* ============================================================
     PAGE 2 — ROOMS
  ============================================================ */
  .rooms-page { padding: 90px 40px 60px; max-width: 1100px; margin: 0 auto; }
  .page-header { margin-bottom: 40px; }
  .page-header h2 { font-family: 'Playfair Display', serif; font-size: 36px; color: var(--dark); margin-bottom: 8px; }
  .page-header p { color: var(--gray); font-size: 15px; }
 
  /* Filter buttons for room types */
  .filter-bar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 32px; }
  .filter-btn { padding: 8px 18px; border-radius: 20px; border: 2px solid #e5e7eb; background: white; font-size: 13px; font-weight: 600; color: var(--gray); transition: all 0.2s; }
  .filter-btn:hover, .filter-btn.active { border-color: var(--primary); background: var(--primary); color: white; }
 
  /* Room Cards */
  .rooms-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
  .room-card {
    background: white; border-radius: var(--radius);
    overflow: hidden; box-shadow: var(--shadow);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .room-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.15); }
  /* Room image placeholder with emoji */
  .room-thumb {
    height: 200px; display: flex; align-items: center; justify-content: center;
    font-size: 64px; position: relative;
    background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
  }
  .room-status-tag {
    position: absolute; top: 12px; right: 12px;
    padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.5px;
  }
  .tag-available { background: #dcfce7; color: #166534; }
  .tag-booked    { background: #fee2e2; color: #991b1b; }
  .room-info { padding: 20px; }
  .room-type-tag { font-size: 11px; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
  .room-info h3 { font-family: 'Playfair Display', serif; font-size: 20px; color: var(--dark); margin-bottom: 8px; }
  .room-info p { font-size: 13px; color: var(--gray); line-height: 1.6; margin-bottom: 14px; }
  .room-details { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }
  .room-detail { font-size: 12px; color: var(--gray); display: flex; align-items: center; gap: 4px; }
  .room-footer { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #f3f4f6; padding-top: 14px; }
  .room-price { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--primary); font-weight: 700; }
  .room-price small { font-family: 'Nunito', sans-serif; font-size: 12px; color: var(--gray); font-weight: 400; }
 
  /* ============================================================
     PAGE 3 — BOOKING FORM
  ============================================================ */
  .booking-page { padding: 90px 40px 60px; max-width: 700px; margin: 0 auto; }
 
  /* Step indicator at top */
  .steps-indicator { display: flex; align-items: center; margin-bottom: 40px; }
  .step-item { display: flex; flex-direction: column; align-items: center; flex: 1; }
  .step-circle {
    width: 36px; height: 36px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 700; border: 2px solid #e5e7eb;
    background: white; color: var(--gray); transition: all 0.3s;
  }
  .step-circle.active { background: var(--primary); border-color: var(--primary); color: white; }
  .step-circle.done   { background: var(--accent);  border-color: var(--accent);  color: white; }
  .step-label { font-size: 11px; margin-top: 6px; color: var(--gray); font-weight: 600; }
  .step-line { flex: 1; height: 2px; background: #e5e7eb; margin: 0 8px; margin-bottom: 20px; }
 
  /* Form Card */
  .form-card { background: white; border-radius: 16px; padding: 36px; box-shadow: var(--shadow); }
  .form-card h2 { font-family: 'Playfair Display', serif; font-size: 26px; color: var(--dark); margin-bottom: 6px; }
  .form-card .sub { font-size: 14px; color: var(--gray); margin-bottom: 28px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .form-row.single { grid-template-columns: 1fr; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-group label { font-size: 12px; font-weight: 700; color: var(--primary); text-transform: uppercase; letter-spacing: 0.5px; }
  .form-group input, .form-group select, .form-group textarea {
    padding: 12px 14px; border: 2px solid #e5e7eb; border-radius: 8px;
    font-size: 14px; color: var(--dark); transition: border-color 0.2s; outline: none;
    background: #fafafa;
  }
  .form-group input:focus, .form-group select:focus { border-color: var(--primary); background: white; }
  .form-group textarea { resize: vertical; min-height: 90px; }
  .form-actions { display: flex; gap: 12px; margin-top: 24px; }
 
  /* Price Summary Box */
  .price-summary { background: #f0fdf4; border: 2px solid #86efac; border-radius: 12px; padding: 20px; margin-bottom: 24px; }
  .price-row { display: flex; justify-content: space-between; font-size: 14px; padding: 6px 0; border-bottom: 1px solid #bbf7d0; }
  .price-row:last-child { border-bottom: none; font-weight: 700; font-size: 16px; color: var(--primary); }
  .price-row span:first-child { color: var(--gray); }
 
  /* Success Confirmation */
  .success-box { text-align: center; padding: 20px 0; }
  .success-icon { font-size: 72px; margin-bottom: 16px; animation: pop 0.5s ease; }
  .success-box h2 { font-family: 'Playfair Display', serif; font-size: 30px; color: var(--primary); margin-bottom: 10px; }
  .success-box p { color: var(--gray); font-size: 15px; line-height: 1.7; margin-bottom: 24px; }
  .booking-ref { display: inline-block; background: #f0fdf4; border: 2px solid var(--primary); border-radius: 8px; padding: 10px 24px; font-size: 18px; font-weight: 700; color: var(--primary); letter-spacing: 2px; margin-bottom: 24px; }
 
  /* ============================================================
     PAGE 4 — MY BOOKINGS (Dashboard)
  ============================================================ */
  .bookings-page { padding: 90px 40px 60px; max-width: 1000px; margin: 0 auto; }
  .stats-row { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; margin-bottom: 36px; }
  .stat-box { background: white; border-radius: var(--radius); padding: 20px 24px; box-shadow: var(--shadow); border-left: 4px solid var(--primary); }
  .stat-box .stat-num { font-family: 'Playfair Display', serif; font-size: 36px; color: var(--primary); font-weight: 700; }
  .stat-box .stat-label { font-size: 13px; color: var(--gray); margin-top: 4px; }
  .bookings-list { display: flex; flex-direction: column; gap: 16px; }
  .booking-item {
    background: white; border-radius: var(--radius); padding: 22px 24px;
    box-shadow: var(--shadow); display: flex; align-items: center;
    gap: 20px; flex-wrap: wrap;
  }
  .booking-emoji { font-size: 40px; }
  .booking-info { flex: 1; min-width: 200px; }
  .booking-info h4 { font-family: 'Playfair Display', serif; font-size: 18px; color: var(--dark); margin-bottom: 4px; }
  .booking-info p { font-size: 13px; color: var(--gray); }
  .booking-ref-tag { font-size: 11px; font-weight: 700; color: var(--primary); background: #f0fdf4; padding: 3px 10px; border-radius: 12px; display: inline-block; margin-top: 6px; }
  .booking-status { padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; text-transform: uppercase; }
  .status-confirmed { background: #dcfce7; color: #166534; }
  .status-pending   { background: #fef9c3; color: #854d0e; }
  .status-cancelled { background: #fee2e2; color: #991b1b; }
  .booking-amount { font-family: 'Playfair Display', serif; font-size: 20px; color: var(--primary); font-weight: 700; }
 
  /* ============================================================
     PAGE 5 — CONTACT
  ============================================================ */
  .contact-page { padding: 90px 40px 60px; max-width: 900px; margin: 0 auto; }
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
  .contact-info h2 { font-family: 'Playfair Display', serif; font-size: 32px; color: var(--dark); margin-bottom: 12px; }
  .contact-info p { color: var(--gray); font-size: 15px; line-height: 1.8; margin-bottom: 28px; }
  .contact-item { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 20px; }
  .contact-icon { font-size: 24px; }
  .contact-item h4 { font-size: 14px; font-weight: 700; color: var(--dark); margin-bottom: 2px; }
  .contact-item p { font-size: 13px; color: var(--gray); margin: 0; line-height: 1.5; }
 
  /* ============================================================
     SHARED COMPONENTS
  ============================================================ */
 
  /* Alert / Toast */
  .toast {
    position: fixed; bottom: 28px; right: 28px; z-index: 9999;
    background: var(--primary); color: white; padding: 14px 22px;
    border-radius: 10px; font-size: 14px; font-weight: 600;
    box-shadow: 0 8px 24px rgba(0,0,0,0.2); animation: slideLeft 0.4s ease;
    max-width: 320px;
  }
  .toast.error { background: #dc2626; }
 
  /* Empty state */
  .empty-state { text-align: center; padding: 60px 20px; }
  .empty-state .empty-icon { font-size: 64px; margin-bottom: 16px; }
  .empty-state h3 { font-size: 20px; color: var(--dark); margin-bottom: 8px; }
  .empty-state p { color: var(--gray); font-size: 14px; }
 
  /* ============================================================
     ANIMATIONS
  ============================================================ */
  @keyframes fadeUp  { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes slideLeft { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes pop { 0%,100% { transform: scale(1); } 50% { transform: scale(1.2); } }
 
  /* Responsive - phones */
  @media (max-width: 640px) {
    .navbar { padding: 0 16px; }
    .logo { font-size: 18px; }
    .nav-btn { padding: 6px 10px; font-size: 12px; }
    .search-fields { grid-template-columns: 1fr; }
    .contact-grid { grid-template-columns: 1fr; }
    .form-row { grid-template-columns: 1fr; }
    .features { padding: 60px 16px; }
    .rooms-page, .booking-page, .bookings-page, .contact-page { padding: 90px 16px 40px; }
  }
`;
 
// ─── DATA ─────────────────────────────────────────────────────
// This is our mock data — in real app, this comes from Java Spring Boot API
 
const ROOMS = [
  { id: 1, type: "Standard", name: "Cozy Standard Room", desc: "Perfect for solo travelers or couples. Comfortable bed, work desk, and great city view.", price: 1800, status: "available", emoji: "🛏️", sqft: "280 sq ft", bed: "Double Bed", guests: 2, color: "#e8f5e9" },
  { id: 2, type: "Deluxe",   name: "Deluxe Garden Suite", desc: "Wake up to lush garden views. Includes a sitting area and premium amenities.", price: 3200, status: "available", emoji: "🌿", sqft: "420 sq ft", bed: "King Bed", guests: 2, color: "#e0f2fe" },
  { id: 3, type: "Suite",    name: "Royal Suite",          desc: "Our most luxurious room. Private balcony, jacuzzi, and dedicated butler service.", price: 7500, status: "available", emoji: "👑", sqft: "780 sq ft", bed: "Super King", guests: 4, color: "#fef9c3" },
  { id: 4, type: "Family",   name: "Family Fun Room",      desc: "Designed for families — two bedrooms, bunk beds for kids, and a large living area.", price: 4500, status: "booked",     emoji: "👨‍👩‍👧‍👦", sqft: "600 sq ft", bed: "Twin + Bunk", guests: 5, color: "#fce7f3" },
  { id: 5, type: "Standard", name: "Skyline View Room",    desc: "Floor-to-ceiling windows with a stunning city skyline view. Great for romantics.", price: 2200, status: "available", emoji: "🌆", sqft: "300 sq ft", bed: "Queen Bed", guests: 2, color: "#ede9fe" },
  { id: 6, type: "Deluxe",   name: "Pool Access Suite",    desc: "Step directly from your private terrace into the pool. Resort-style luxury.", price: 5600, status: "available", emoji: "🏊", sqft: "520 sq ft", bed: "King Bed", guests: 3, color: "#ecfdf5" },
];
 
const FEATURES = [
  { icon: "🍽️", title: "Fine Dining",      desc: "3 on-site restaurants with world-class chefs and cuisines from around the globe." },
  { icon: "💆",  title: "Luxury Spa",       desc: "Full-service spa with 20+ treatments, sauna, steam room, and relaxation pool." },
  { icon: "🏊",  title: "Infinity Pool",    desc: "Rooftop infinity pool open 24/7 with panoramic city views and poolside bar." },
  { icon: "🏋️", title: "Fitness Centre",   desc: "State-of-the-art gym with personal trainers, yoga studio, and wellness classes." },
  { icon: "🚗",  title: "Free Valet",       desc: "Complimentary valet parking and airport shuttle service for all guests." },
  { icon: "📶",  title: "High-Speed WiFi",  desc: "Gigabit WiFi throughout the hotel — free for all guests, no login needed." },
];
 
// ─── MAIN APP COMPONENT ───────────────────────────────────────
// This is the root component — it controls which page is shown
export default function App() {
 
  // ── STATE (React's memory) ──────────────────────────────────
  const [page, setPage]               = useState("home");        // current page
  const [roomFilter, setRoomFilter]   = useState("All");         // room type filter
  const [selectedRoom, setSelectedRoom] = useState(null);        // room being booked
  const [bookingStep, setBookingStep] = useState(1);             // step 1=form, 2=confirm, 3=done
  const [bookings, setBookings]       = useState([]);            // list of confirmed bookings
  const [toast, setToast]             = useState(null);          // notification message
  const [search, setSearch]           = useState({ checkin: "", checkout: "", guests: "1" });
 
  // ── FORM DATA for booking ───────────────────────────────────
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    checkin: "", checkout: "", guests: "1", special: ""
  });
 
  // ── HELPER FUNCTIONS ────────────────────────────────────────
 
  // Show a small notification at the bottom-right corner
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000); // hide after 3 seconds
  };
 
  // Calculate number of nights between two dates
  const getNights = (cin, cout) => {
    if (!cin || !cout) return 1;
    const diff = new Date(cout) - new Date(cin);
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
  };
 
  // Generate a random booking reference like "HT-8472"
  const generateRef = () => "HT-" + Math.floor(1000 + Math.random() * 9000);
 
  // When user clicks "Book Now" on a room card
  const startBooking = (room) => {
    if (room.status === "booked") {
      showToast("Sorry, this room is already booked!", "error");
      return;
    }
    setSelectedRoom(room);
    setForm({ ...form, checkin: search.checkin, checkout: search.checkout });
    setBookingStep(1);
    setPage("book");
  };
 
  // When user submits the booking form (Step 1 → Step 2)
  const submitForm = () => {
    // Basic validation — make sure required fields are filled
    if (!form.name || !form.email || !form.checkin || !form.checkout) {
      showToast("Please fill in all required fields!", "error");
      return;
    }
    if (new Date(form.checkout) <= new Date(form.checkin)) {
      showToast("Check-out must be after check-in!", "error");
      return;
    }
    setBookingStep(2); // move to confirmation step
  };
 
  // When user confirms the booking (Step 2 → Step 3)
  const confirmBooking = () => {
    const nights = getNights(form.checkin, form.checkout);
    const total  = selectedRoom.price * nights;
    const ref    = generateRef();
 
    // Create new booking object and add to our bookings list
    const newBooking = {
      id: Date.now(),
      ref,
      room: selectedRoom.name,
      emoji: selectedRoom.emoji,
      guest: form.name,
      email: form.email,
      checkin: form.checkin,
      checkout: form.checkout,
      nights,
      total,
      status: "confirmed",
    };
    setBookings(prev => [newBooking, ...prev]);
    setBookingStep(3); // move to success screen
    showToast("🎉 Booking confirmed successfully!");
  };
 
  // ── CALCULATED VALUES ───────────────────────────────────────
  const nights    = getNights(form.checkin, form.checkout);
  const roomTotal = selectedRoom ? selectedRoom.price * nights : 0;
  const tax       = Math.round(roomTotal * 0.12);  // 12% GST
  const grandTotal = roomTotal + tax;
 
  // Filter rooms by selected type
  const filteredRooms = ROOMS.filter(r =>
    roomFilter === "All" || r.type === roomFilter
  );
 
  // ── RENDER ──────────────────────────────────────────────────
  return (
    <div>
      <style>{CSS}</style>
 
      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="logo">Grand<span>Stay</span> Hotel</div>
        <div className="nav-links">
          {/* Each button sets the current page */}
          {[
            { id: "home",     label: "🏠 Home"        },
            { id: "rooms",    label: "🛏️ Rooms"       },
            { id: "book",     label: "📋 Book Now"     },
            { id: "mybookings", label: "📁 My Bookings" },
            { id: "contact",  label: "📞 Contact"      },
          ].map(nav => (
            <button
              key={nav.id}
              className={`nav-btn ${page === nav.id ? "active" : ""}`}
              onClick={() => setPage(nav.id)}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </nav>
 
      {/* ══════════════════════════════════════
          PAGE 1 — HOME
      ══════════════════════════════════════ */}
      {page === "home" && (
        <div className="page">
 
          {/* Hero Section */}
          <section className="hero">
            <div className="hero-content">
              <div className="hero-badge">⭐ 5-Star Luxury Hotel</div>
              <h1>Your Perfect <em>Getaway</em> Awaits You</h1>
              <p>
                Experience world-class hospitality at GrandStay Hotel.
                Stunning rooms, exceptional dining, and unforgettable memories.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-orange" onClick={() => setPage("rooms")}>
                  Explore Rooms
                </button>
                <button className="btn btn-outline" style={{ color: "white", borderColor: "white" }} onClick={() => setPage("contact")}>
                  Contact Us
                </button>
              </div>
            </div>
          </section>
 
          {/* Quick Search Box */}
          <div style={{ background: "#f8fafc", padding: "0 40px 60px" }}>
            <div className="search-box">
              <h3>🔍 Quick Room Search</h3>
              <div className="search-fields">
                <div className="field-group">
                  <label>Check-In Date</label>
                  <input
                    type="date"
                    value={search.checkin}
                    onChange={e => setSearch({ ...search, checkin: e.target.value })}
                  />
                </div>
                <div className="field-group">
                  <label>Check-Out Date</label>
                  <input
                    type="date"
                    value={search.checkout}
                    onChange={e => setSearch({ ...search, checkout: e.target.value })}
                  />
                </div>
                <div className="field-group">
                  <label>Guests</label>
                  <select
                    value={search.guests}
                    onChange={e => setSearch({ ...search, guests: e.target.value })}
                  >
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Guest{n>1?"s":""}</option>)}
                  </select>
                </div>
                <button className="btn btn-green" onClick={() => setPage("rooms")}>
                  Search Rooms
                </button>
              </div>
            </div>
          </div>
 
          {/* Features / Amenities Section */}
          <section className="features">
            <div className="section-label">Why Choose Us</div>
            <h2 className="section-title">Everything You Need, <br/>Under One Roof</h2>
            <p className="section-sub">
              From world-class dining to a full-service spa, GrandStay offers
              every luxury you could ever want.
            </p>
            <div className="features-grid">
              {FEATURES.map((f, i) => (
                <div key={i} className="feature-card">
                  <div className="feature-icon">{f.icon}</div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </section>
 
          {/* Call to Action */}
          <div style={{ background: "var(--primary)", padding: "60px 40px", textAlign: "center" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: "white", fontSize: 32, marginBottom: 12 }}>
              Ready to Experience Luxury?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: 28, fontSize: 15 }}>
              Book your stay today and get 15% off your first booking!
            </p>
            <button className="btn btn-orange" onClick={() => setPage("rooms")}>
              Book Your Room Now →
            </button>
          </div>
        </div>
      )}
 
      {/* ══════════════════════════════════════
          PAGE 2 — ROOMS
      ══════════════════════════════════════ */}
      {page === "rooms" && (
        <div className="page">
          <div className="rooms-page">
            <div className="page-header">
              <h2>Our Rooms & Suites</h2>
              <p>Choose from {ROOMS.length} beautifully designed rooms for every occasion and budget.</p>
            </div>
 
            {/* Filter Bar — click to filter rooms by type */}
            <div className="filter-bar">
              {["All", "Standard", "Deluxe", "Suite", "Family"].map(type => (
                <button
                  key={type}
                  className={`filter-btn ${roomFilter === type ? "active" : ""}`}
                  onClick={() => setRoomFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>
 
            {/* Room Cards Grid */}
            <div className="rooms-grid">
              {filteredRooms.map(room => (
                <div key={room.id} className="room-card">
 
                  {/* Room Image (emoji placeholder) */}
                  <div className="room-thumb" style={{ background: `linear-gradient(135deg, ${room.color}, ${room.color}88)` }}>
                    {room.emoji}
                    {/* Available / Booked tag */}
                    <span className={`room-status-tag ${room.status === "available" ? "tag-available" : "tag-booked"}`}>
                      {room.status === "available" ? "✅ Available" : "❌ Booked"}
                    </span>
                  </div>
 
                  {/* Room Details */}
                  <div className="room-info">
                    <div className="room-type-tag">{room.type}</div>
                    <h3>{room.name}</h3>
                    <p>{room.desc}</p>
 
                    {/* Icons showing room specs */}
                    <div className="room-details">
                      <span className="room-detail">📐 {room.sqft}</span>
                      <span className="room-detail">🛏️ {room.bed}</span>
                      <span className="room-detail">👥 Up to {room.guests}</span>
                    </div>
 
                    <div className="room-footer">
                      <div className="room-price">
                        ₹{room.price.toLocaleString()}
                        <small> / night</small>
                      </div>
                      <button
                        className={`btn ${room.status === "available" ? "btn-green" : "btn-outline"}`}
                        style={room.status !== "available" ? { opacity: 0.5, cursor: "not-allowed" } : {}}
                        onClick={() => startBooking(room)}
                      >
                        {room.status === "available" ? "Book Now" : "Unavailable"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
 
      {/* ══════════════════════════════════════
          PAGE 3 — BOOKING (3 Steps)
      ══════════════════════════════════════ */}
      {page === "book" && (
        <div className="page">
          <div className="booking-page">
            <div className="page-header">
              <h2>Book Your Stay</h2>
              <p>Complete your reservation in just 3 simple steps.</p>
            </div>
 
            {/* Step Progress Indicator */}
            <div className="steps-indicator">
              {/* FIX 11: Moved key from inner <div> to <React.Fragment> so React can track items correctly */}
            {["Your Details", "Review", "Confirmed"].map((label, i) => (
                <React.Fragment key={label}>
                  <div className="step-item">
                    <div className={`step-circle ${bookingStep === i+1 ? "active" : bookingStep > i+1 ? "done" : ""}`}>
                      {bookingStep > i+1 ? "✓" : i+1}
                    </div>
                    <div className="step-label">{label}</div>
                  </div>
                  {i < 2 && <div className="step-line" />}
                </React.Fragment>
              ))}
            </div>
 
            {/* ── STEP 1: Fill in guest details ── */}
            {bookingStep === 1 && (
              <div className="form-card">
                <h2>Guest Details</h2>
                <p className="sub">
                  {selectedRoom
                    ? `You're booking: ${selectedRoom.emoji} ${selectedRoom.name}`
                    : "Please select a room first from the Rooms page."}
                </p>
 
                {/* If no room selected, show prompt */}
                {!selectedRoom ? (
                  <div className="empty-state">
                    <div className="empty-icon">🛏️</div>
                    <h3>No Room Selected</h3>
                    <p>Go to the Rooms page and click "Book Now" on a room.</p>
                    <br />
                    <button className="btn btn-green" onClick={() => setPage("rooms")}>Browse Rooms</button>
                  </div>
                ) : (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Full Name *</label>
                        <input placeholder="e.g. Rahul Sharma" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label>Email Address *</label>
                        <input type="email" placeholder="rahul@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label>Number of Guests</label>
                        <select value={form.guests} onChange={e => setForm({...form, guests: e.target.value})}>
                          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Guest{n>1?"s":""}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Check-In Date *</label>
                        <input type="date" value={form.checkin} onChange={e => setForm({...form, checkin: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label>Check-Out Date *</label>
                        <input type="date" value={form.checkout} onChange={e => setForm({...form, checkout: e.target.value})} />
                      </div>
                    </div>
                    <div className="form-row single">
                      <div className="form-group">
                        <label>Special Requests (optional)</label>
                        <textarea placeholder="e.g. Early check-in, high floor, vegetarian meals..." value={form.special} onChange={e => setForm({...form, special: e.target.value})} />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-outline" onClick={() => setPage("rooms")}>← Back to Rooms</button>
                      <button className="btn btn-green" style={{ flex: 1 }} onClick={submitForm}>Continue to Review →</button>
                    </div>
                  </>
                )}
              </div>
            )}
 
            {/* ── STEP 2: Review & Confirm ── */}
            {bookingStep === 2 && selectedRoom && (
              <div className="form-card">
                <h2>Review Your Booking</h2>
                <p className="sub">Please review your details before confirming.</p>
 
                {/* Price Breakdown */}
                <div className="price-summary">
                  <div className="price-row">
                    <span>Room</span>
                    <span>{selectedRoom.emoji} {selectedRoom.name}</span>
                  </div>
                  <div className="price-row">
                    <span>Duration</span>
                    <span>{nights} night{nights > 1 ? "s" : ""} ({form.checkin} → {form.checkout})</span>
                  </div>
                  <div className="price-row">
                    <span>Room Rate</span>
                    <span>₹{selectedRoom.price.toLocaleString()} × {nights} nights = ₹{roomTotal.toLocaleString()}</span>
                  </div>
                  <div className="price-row">
                    <span>GST (12%)</span>
                    <span>₹{tax.toLocaleString()}</span>
                  </div>
                  <div className="price-row">
                    <span>Total Amount</span>
                    <span>₹{grandTotal.toLocaleString()}</span>
                  </div>
                </div>
 
                {/* Guest Info Summary */}
                <div style={{ background: "#f9fafb", borderRadius: 8, padding: 16, marginBottom: 20, fontSize: 14 }}>
                  <p><strong>Guest:</strong> {form.name} | <strong>Email:</strong> {form.email}</p>
                  <p style={{ marginTop: 6 }}><strong>Phone:</strong> {form.phone || "Not provided"} | <strong>Guests:</strong> {form.guests}</p>
                  {form.special && <p style={{ marginTop: 6 }}><strong>Requests:</strong> {form.special}</p>}
                </div>
 
                <div style={{ background: "#fefce8", border: "1px solid #fde68a", borderRadius: 8, padding: 14, marginBottom: 20, fontSize: 13, color: "#92400e" }}>
                  💳 <strong>Payment note:</strong> In a real app, this connects to a payment gateway like Razorpay or Stripe. For this demo, clicking confirm will simulate a successful payment.
                </div>
 
                <div className="form-actions">
                  <button className="btn btn-outline" onClick={() => setBookingStep(1)}>← Edit Details</button>
                  <button className="btn btn-orange" style={{ flex: 1 }} onClick={confirmBooking}>
                    ✅ Confirm & Pay ₹{grandTotal.toLocaleString()}
                  </button>
                </div>
              </div>
            )}
 
            {/* ── STEP 3: Success! ── */}
            {bookingStep === 3 && (
              <div className="form-card">
                <div className="success-box">
                  <div className="success-icon">🎉</div>
                  <h2>Booking Confirmed!</h2>
                  <p>
                    Thank you, <strong>{form.name}</strong>! Your booking at GrandStay Hotel
                    has been confirmed. A confirmation email has been sent to <strong>{form.email}</strong>.
                  </p>
                  <div className="booking-ref">{bookings[0]?.ref}</div>
                  <div className="price-summary" style={{ textAlign: "left", marginBottom: 24 }}>
                    <div className="price-row"><span>Room</span><span>{selectedRoom?.name}</span></div>
                    <div className="price-row"><span>Check-In</span><span>{form.checkin}</span></div>
                    <div className="price-row"><span>Check-Out</span><span>{form.checkout}</span></div>
                    <div className="price-row"><span>Total Paid</span><span>₹{grandTotal.toLocaleString()}</span></div>
                  </div>
                  <div className="form-actions" style={{ justifyContent: "center" }}>
                    <button className="btn btn-green" onClick={() => { setPage("mybookings"); }}>View My Bookings</button>
                    <button className="btn btn-outline" onClick={() => { setPage("rooms"); setSelectedRoom(null); setBookingStep(1); }}>Book Another Room</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
 
      {/* ══════════════════════════════════════
          PAGE 4 — MY BOOKINGS
      ══════════════════════════════════════ */}
      {page === "mybookings" && (
        <div className="page">
          <div className="bookings-page">
            <div className="page-header">
              <h2>My Bookings</h2>
              <p>View and manage all your reservations at GrandStay Hotel.</p>
            </div>
 
            {/* Quick Stats */}
            <div className="stats-row">
              <div className="stat-box">
                <div className="stat-num">{bookings.length}</div>
                <div className="stat-label">Total Bookings</div>
              </div>
              <div className="stat-box" style={{ borderColor: "#f59e0b" }}>
                <div className="stat-num" style={{ color: "#d97706" }}>
                  {bookings.filter(b => b.status === "confirmed").length}
                </div>
                <div className="stat-label">Confirmed</div>
              </div>
              <div className="stat-box" style={{ borderColor: "#10b981" }}>
                <div className="stat-num" style={{ color: "#059669" }}>
                  ₹{bookings.reduce((sum, b) => sum + b.total, 0).toLocaleString()}
                </div>
                <div className="stat-label">Total Spent</div>
              </div>
            </div>
 
            {/* Bookings List */}
            {bookings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No Bookings Yet</h3>
                <p>You haven't made any reservations. Browse our rooms and book your stay!</p>
                <br />
                <button className="btn btn-green" onClick={() => setPage("rooms")}>Browse Rooms</button>
              </div>
            ) : (
              <div className="bookings-list">
                {bookings.map(booking => (
                  <div key={booking.id} className="booking-item">
                    <div className="booking-emoji">{booking.emoji}</div>
                    <div className="booking-info">
                      <h4>{booking.room}</h4>
                      <p>👤 {booking.guest} · 📧 {booking.email}</p>
                      <p>📅 {booking.checkin} → {booking.checkout} ({booking.nights} night{booking.nights>1?"s":""})</p>
                      <div className="booking-ref-tag">{booking.ref}</div>
                    </div>
                    <span className={`booking-status status-${booking.status}`}>
                      {booking.status === "confirmed" ? "✅ Confirmed" : booking.status}
                    </span>
                    <div className="booking-amount">₹{booking.total.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
 
      {/* ══════════════════════════════════════
          PAGE 5 — CONTACT
      ══════════════════════════════════════ */}
      {page === "contact" && (
        <div className="page">
          <div className="contact-page">
            <div className="contact-grid">
 
              {/* Contact Info */}
              <div className="contact-info">
                <div className="section-label">Get In Touch</div>
                <h2>We're Here to Help You</h2>
                <p>
                  Have a question about your booking or want to plan a special event?
                  Our friendly team is available 24/7 to assist you.
                </p>
                {[
                  { icon: "📍", title: "Our Address",   info: "12, Palace Road, Jaipur, Rajasthan 302001" },
                  { icon: "📞", title: "Phone Number",  info: "+91 98765 43210\n+91 14122 55555" },
                  { icon: "📧", title: "Email Address", info: "reservations@grandstay.com\nsupport@grandstay.com" },
                  { icon: "🕐", title: "Working Hours", info: "Front Desk: 24/7\nSpa & Pool: 6am – 11pm" },
                ].map(item => (
                  <div key={item.title} className="contact-item">
                    <span className="contact-icon">{item.icon}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p style={{ whiteSpace: "pre-line" }}>{item.info}</p>
                    </div>
                  </div>
                ))}
              </div>
 
              {/* Contact Form */}
              <div className="form-card">
                <h2>Send a Message</h2>
                <p className="sub">We'll get back to you within 2 hours.</p>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input placeholder="Rahul Sharma" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="rahul@email.com" />
                  </div>
                </div>
                <div className="form-row single">
                  <div className="form-group">
                    <label>Subject</label>
                    <input placeholder="e.g. Booking inquiry, Special request..." />
                  </div>
                </div>
                <div className="form-row single">
                  <div className="form-group">
                    <label>Message</label>
                    <textarea placeholder="Type your message here..." style={{ minHeight: 120 }} />
                  </div>
                </div>
                <button className="btn btn-green" style={{ width: "100%" }}
                  onClick={() => showToast("✉️ Message sent! We'll reply within 2 hours.")}>
                  Send Message →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
 
      {/* ── TOAST NOTIFICATION ── */}
      {/* Shows at bottom-right when something happens */}
      {toast && (
        <div className={`toast ${toast.type === "error" ? "error" : ""}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
 
