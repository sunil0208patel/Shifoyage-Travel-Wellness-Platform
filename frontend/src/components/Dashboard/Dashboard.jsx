import React, { useState, useEffect } from "react";
import { 
  FaSuitcase, FaCalendarCheck, FaHeart, FaStar, 
  FaPlane, FaHotel, FaUser, FaSearch, 
  FaChartLine, FaCog, FaHome, FaMapMarkerAlt,
  FaClock, FaGlobe, FaCamera, FaMap, FaArrowRight
} from "react-icons/fa";
import { MdDiscount, MdFlight, MdHotel } from "react-icons/md";
import { IoHeart } from "react-icons/io5";
import { GiPriceTag } from "react-icons/gi";
import "./Dashboard.css";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  const userStats = [
    { id: 1, title: "Active Trips", value: "3", icon: <FaSuitcase />, color: "blue", change: "+2" },
    { id: 2, title: "Upcoming", value: "12", icon: <FaCalendarCheck />, color: "blue", change: "+5" },
    { id: 3, title: "Wishlist", value: "7", icon: <FaHeart />, color: "blue", change: "+3" },
    { id: 4, title: "Travel Points", value: "2,450", icon: <FaStar />, color: "blue", change: "+320" }
  ];

  const upcomingTrips = [
    { 
      id: 1, 
      destination: "Goa Beach Vacation", 
      date: "Dec 15-20, 2024", 
      status: "Confirmed", 
      progress: 100,
      image: "bg-[url('https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600')]",
      price: "₹15,999"
    },
    { 
      id: 2, 
      destination: "Ladakh Adventure", 
      date: "Jan 5-12, 2025", 
      status: "Planning", 
      progress: 75,
      image: "bg-[url('https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=600')]",
      price: "₹28,999"
    },
    { 
      id: 3, 
      destination: "Mount Abu Retreat", 
      date: "Feb 10-15, 2025", 
      status: "In Progress", 
      progress: 50,
      image: "bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQdGfAhs4AS71TXWr1rgZmLWhm0RYVERbEuQ&s')]",
      price: "₹24,999"
    }
  ];

  const recentBookings = [
    { id: 1, type: "Flight", details: "DEL → GOI", date: "15 Dec 2024", amount: "₹8,499" },
    { id: 2, type: "Hotel", details: "Goa Resort", date: "15-20 Dec 2024", amount: "₹12,499" },
    { id: 3, type: "Package", details: "Rann of Kutch", date: "5 Jan 2025", amount: "₹18,499" }
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="logo">Travel<span>Explorer</span></h1>
          <p className="tagline">Manage your travel adventures</p>
        </div>
        <div className="user-profile">
          <div className="avatar"><FaUser /></div>
          <div className="user-info">
            <span className="user-name">Rahul Sharma</span>
            <span className="user-role">Premium Member</span>
          </div>
        </div>
      </header>

      <div className="dashboard-main">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <nav className="sidebar-nav">
            <NavItem icon={<FaHome />} label="Dashboard" active={activeTab==="dashboard"} onClick={()=>setActiveTab("dashboard")} />
            <NavItem icon={<FaSuitcase />} label="My Trips" active={activeTab==="trips"} onClick={()=>setActiveTab("trips")} />
            <NavItem icon={<MdFlight />} label="Flights" active={activeTab==="flights"} onClick={()=>setActiveTab("flights")} />
            <NavItem icon={<MdHotel />} label="Hotels" active={activeTab==="hotels"} onClick={()=>setActiveTab("hotels")} />
            <NavItem icon={<IoHeart />} label="Wishlist" active={activeTab==="wishlist"} onClick={()=>setActiveTab("wishlist")} />
            <NavItem icon={<FaMapMarkerAlt />} label="Destinations" active={activeTab==="destinations"} onClick={()=>setActiveTab("destinations")} />
            <NavItem icon={<FaCog />} label="Settings" active={activeTab==="settings"} onClick={()=>setActiveTab("settings")} />
          </nav>
          <div className="sidebar-footer">
            <div className="discount-banner">
              <MdDiscount className="discount-icon" />
              <div>
                <span className="banner-title">Special Offer!</span>
                <span className="banner-sub">Get 20% off on next booking</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="dashboard-content">
          <section className="stats-section">
            <h2 className="section-title">Travel Overview</h2>
            <div className="stats-grid">
              {userStats.map(stat => <StatCard key={stat.id} {...stat} />)}
            </div>
          </section>

          <section className="trips-section">
            <div className="section-header">
              <h2 className="section-title">Upcoming Trips</h2>
              <button className="view-all-btn">View All <FaArrowRight /></button>
            </div>
            <div className="trips-grid">
              {upcomingTrips.map(trip => <TripCard key={trip.id} {...trip} />)}
            </div>
          </section>

          <section className="bookings-section">
            <h2 className="section-title">Recent Bookings</h2>
            <div className="bookings-list">
              {recentBookings.map(booking => <BookingItem key={booking.id} {...booking} />)}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* ---------------- NAV ITEM ---------------- */
function NavItem({ icon, label, active, onClick }) {
  return (
    <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>
      <span className="nav-icon">{icon}</span>
      <span className="nav-label">{label}</span>
      {active && <div className="active-indicator"></div>}
    </button>
  );
}

/* ---------------- STAT CARD ---------------- */
function StatCard({ title, value, icon, color, change }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3 className="stat-value">{value}</h3>
        <p className="stat-title">{title}</p>
      </div>
      <div className="stat-change">{change}</div>
    </div>
  );
}

/* ---------------- TRIP CARD ---------------- */
function TripCard({ destination, date, status, progress, image, price }) {
  const statusColors = {
    "Confirmed": "status-confirmed",
    "Planning": "status-planning",
    "In Progress": "status-progress"
  };

  return (
    <div className="dashboard-trip-card">
      <div className={`trip-image ${image}`}>
        <div className="trip-overlay"></div>
        <div className="trip-price"><GiPriceTag /> {price}</div>
      </div>
      <div className="trip-content">
        <div className="trip-header">
          <h3>{destination}</h3>
          <span className={`status-badge ${statusColors[status]}`}>{status}</span>
        </div>
        <p className="trip-date"><FaClock /> {date}</p>
        <div className="progress-section">
          <div className="progress-header">
            <span>Trip Readiness</span>
            <span>{progress}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        <div className="trip-actions">
          <button className="view-btn">View Details</button>
          <button className="manage-btn">Manage</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- BOOKING ITEM ---------------- */
function BookingItem({ type, details, date, amount }) {
  const typeIcons = {
    "Flight": <MdFlight />,
    "Hotel": <MdHotel />,
    "Package": <FaSuitcase />
  };

  return (
    <div className="booking-item">
      <div className="booking-icon">{typeIcons[type]}</div>
      <div className="booking-details">
        <h4>{details}</h4>
        <p className="booking-type">{type}</p>
        <p className="booking-date">{date}</p>
      </div>
      <div className="booking-amount">{amount}</div>
    </div>
  );
}

export default Dashboard;
