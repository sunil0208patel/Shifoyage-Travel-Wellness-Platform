import React, { useState } from "react";
import { FaClock, FaMapMarkedAlt, FaStar, FaUsers, FaTag, FaArrowLeft } from "react-icons/fa";
import { IoHeart } from "react-icons/io5";
import { MdDiscount } from "react-icons/md";
import { GiPriceTag } from "react-icons/gi";
import "./Trips.css";
import Topsection from "../Layout/Topsection";
import Mapsearch from "./Mapsearch";

function Trips() {
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const data = [
    {
      id: 1,
      img: "bg-[url('/AA1.jpg')]",
      title: "Mount Abu & Udaipur - Lakes and Hills",
      desc: "Experience the royal charm of Udaipur and the serene beauty of Mount Abu. Explore palaces, Jain temples and boat rides on lakes.",
      duration: "5D / 6N",
      location: "Udaipur",
      price: "₹24,999",
      originalPrice: "₹29,999",
      discount: "17%",
      rating: 4.7,
      reviews: 128,
      includes: ["Accommodation", "Meals", "Transport", "Sightseeing", "Guide"],
      highlights: ["Lake Pichola Boat Ride", "City Palace Visit", "Dilwara Jain Temples", "Sunset Point"],
      category: "Hill Station",
      groupSize: "4-12 people",
      bestTime: "Oct-Mar"
    },
    {
      id: 2,
      img: "bg-[url('/AA2.jpg')]",
      title: "Rann of Kutch - White Desert Magic",
      desc: "Witness the surreal beauty of the White Desert during Rann Utsav with Kutchi culture and moonlit salt desert.",
      duration: "4D / 5N",
      location: "Rann of Kutch",
      price: "₹18,499",
      originalPrice: "₹22,999",
      discount: "20%",
      rating: 4.8,
      reviews: 95,
      includes: ["Tent Stay", "All Meals", "Cultural Shows", "Desert Safari", "Transport"],
      highlights: ["Rann Utsav", "White Desert", "Kutchi Culture", "Full Moon Night"],
      category: "Desert",
      groupSize: "6-15 people",
      bestTime: "Nov-Feb"
    },
    {
      id: 3,
      img: "bg-[url('/AA3.jpg')]",
      title: "Goa - Beach, Bliss & Beyond",
      desc: "Enjoy pristine beaches, Portuguese heritage, water sports, nightlife and laid-back vibes of Goa.",
      duration: "4D / 5N",
      location: "Goa",
      price: "₹15,999",
      originalPrice: "₹19,999",
      discount: "20%",
      rating: 4.6,
      reviews: 210,
      includes: ["Beach Resort", "Breakfast", "Water Sports", "City Tour", "Pub Entry"],
      highlights: ["Beach Hopping", "Water Sports", "Portuguese Architecture", "Nightlife"],
      category: "Beach",
      groupSize: "2-8 people",
      bestTime: "Oct-Mar"
    },
    {
      id: 4,
      img: "bg-[url('/AA4.jpg')]",
      title: "Jaisalmer - The Golden City Adventure",
      desc: "Explore forts, camel safaris and camp under starlit skies in the Thar Desert.",
      duration: "4D / 5N",
      location: "Jaisalmer",
      price: "₹16,999",
      originalPrice: "₹21,499",
      discount: "21%",
      rating: 4.5,
      reviews: 87,
      includes: ["Desert Camp", "Camel Safari", "Meals", "Fort Visit", "Cultural Evening"],
      highlights: ["Jaisalmer Fort", "Desert Camping", "Camel Safari", "Sand Dunes"],
      category: "Desert",
      groupSize: "4-10 people",
      bestTime: "Oct-Mar"
    },
    {
      id: 5,
      img: "bg-[url('/AA5.jpg')]",
      title: "Bodh Gaya - Journey to Enlightenment",
      desc: "Walk the path of Buddha, meditation at Mahabodhi Temple and explore Nalanda & Rajgir.",
      duration: "3D / 3N",
      location: "Bodh Gaya",
      price: "₹12,499",
      originalPrice: "₹14,999",
      discount: "17%",
      rating: 4.4,
      reviews: 64,
      includes: ["Hotel Stay", "Vegetarian Meals", "Temple Visits", "Guide", "Transport"],
      highlights: ["Mahabodhi Temple", "Meditation Sessions", "Nalanda University", "Rajgir"],
      category: "Spiritual",
      groupSize: "8-20 people",
      bestTime: "Oct-Mar"
    },
    {
      id: 6,
      img: "bg-[url('/AA6.jpg')]",
      title: "Spiritual Varanasi - The City of Light",
      desc: "Witness mesmerizing Ganga Aarti, ancient temples and timeless spiritual culture.",
      duration: "3D / 3N",
      location: "Varanasi",
      price: "₹11,999",
      originalPrice: "₹14,499",
      discount: "17%",
      rating: 4.7,
      reviews: 142,
      includes: ["Hotel Stay", "Meals", "Boat Ride", "Temple Visits", "Aarti Ceremony"],
      highlights: ["Ganga Aarti", "Morning Boat Ride", "Temple Tour", "Local Cuisine"],
      category: "Spiritual",
      groupSize: "6-15 people",
      bestTime: "Oct-Mar"
    },
    {
      id: 7,
      img: "bg-[url('/AA7.jpg')]",
      title: "Spiti Valley - The Middle Land",
      desc: "Cold desert landscapes, Tibetan monasteries and breathtaking Himalayan views.",
      duration: "8D / 9N",
      location: "Spiti",
      price: "₹34,999",
      originalPrice: "₹39,999",
      discount: "13%",
      rating: 4.9,
      reviews: 78,
      includes: ["Homestays", "All Meals", "Transport", "Guide", "Permits"],
      highlights: ["Key Monastery", "Chandratal Lake", "Kunzum Pass", "Tabo Monastery"],
      category: "Mountains",
      groupSize: "4-8 people",
      bestTime: "May-Oct"
    },
    {
      id: 8,
      img: "bg-[url('/AA8.jpg')]",
      title: "Exploring Pachmarhi - Queen of Satpura",
      desc: "Discover waterfalls, caves and viewpoints of Madhya Pradesh's only hill station.",
      duration: "2D / 3N",
      location: "Pachmarhi",
      price: "₹8,999",
      originalPrice: "₹10,999",
      discount: "18%",
      rating: 4.3,
      reviews: 56,
      includes: ["Resort Stay", "Meals", "Sightseeing", "Guide", "Transport"],
      highlights: ["Bee Falls", "Pandava Caves", "Dhoopgarh Sunset", "Jata Shankar Cave"],
      category: "Hill Station",
      groupSize: "4-15 people",
      bestTime: "Oct-Mar"
    },
    {
      id: 9,
      img: "bg-[url('/AA9.jpg')]",
      title: "Vietnam - Land of the Blue Dragon",
      desc: "From Hanoi streets to Ha Long Bay's emerald waters, explore Vietnam's charm.",
      duration: "7D / 6N",
      location: "Vietnam",
      price: "₹45,999",
      originalPrice: "₹52,999",
      discount: "13%",
      rating: 4.8,
      reviews: 92,
      includes: ["Hotels", "Some Meals", "Flights", "Sightseeing", "Visa Assistance"],
      highlights: ["Ha Long Bay Cruise", "Hanoi Old Quarter", "Hoi An Ancient Town", "Mekong Delta"],
      category: "International",
      groupSize: "6-12 people",
      bestTime: "Nov-Apr"
    },
    {
      id: 10,
      img: "bg-[url('/AA10.jpg')]",
      title: "Tawa Resort - A Day of Tranquility",
      desc: "Peaceful escape with backwaters, boat rides and serene nature views.",
      duration: "1 Day",
      location: "Tawa",
      price: "₹2,499",
      originalPrice: "₹3,199",
      discount: "22%",
      rating: 4.2,
      reviews: 48,
      includes: ["Resort Access", "Lunch", "Boat Ride", "Activities"],
      highlights: ["Backwater Boat Ride", "Nature Walk", "Bird Watching", "Sunset View"],
      category: "Resort",
      groupSize: "2-10 people",
      bestTime: "Year Round"
    },
    {
      id: 11,
      img: "bg-[url('/AA11.jpg')]",
      title: "Majestic Ladakh Adventure",
      desc: "Explore monasteries, high passes and pristine blue lakes of Ladakh.",
      duration: "6D / 7N",
      location: "Ladakh",
      price: "₹28,999",
      originalPrice: "₹34,999",
      discount: "17%",
      rating: 4.9,
      reviews: 156,
      includes: ["Hotel/Camp Stay", "Meals", "Transport", "Inner Line Permits", "Guide"],
      highlights: ["Pangong Lake", "Nubra Valley", "Magnetic Hill", "Leh Palace"],
      category: "Mountains",
      groupSize: "4-10 people",
      bestTime: "May-Sep"
    },
    {
      id: 12,
      img: "bg-[url('/AA12.jpg')]",
      title: "Tungnath - Chopta - Chandrashila Trek",
      desc: "Himalayan trek covering Devprayag, Tungnath, Chandrashila & Deoria Tal.",
      duration: "3D / 4N",
      location: "Chopta",
      price: "₹9,999",
      originalPrice: "₹12,499",
      discount: "20%",
      rating: 4.6,
      reviews: 89,
      includes: ["Camping", "All Meals", "Trek Guide", "Equipment", "Transport"],
      highlights: ["Chandrashila Summit", "Tungnath Temple", "Deoria Tal", "Sunrise Views"],
      category: "Trekking",
      groupSize: "8-20 people",
      bestTime: "Apr-Nov"
    },
    {
      id: 13,
      img: "bg-[url('/AA13.jpg')]",
      title: "Manali - Solang Valley - Kasol",
      desc: "Adventure, temples, snow peaks and hippie vibes of Kasol.",
      duration: "3D / 4N",
      location: "Manali",
      price: "₹14,999",
      originalPrice: "₹18,499",
      discount: "19%",
      rating: 4.5,
      reviews: 123,
      includes: ["Hotel Stay", "Breakfast", "Transport", "Sightseeing"],
      highlights: ["Solang Valley", "Hadimba Temple", "Kasol Cafes", "River Rafting"],
      category: "Hill Station",
      groupSize: "2-8 people",
      bestTime: "Oct-Jun"
    },
    {
      id: 14,
      img: "bg-[url('/AA14.jpg')]",
      title: "Triund - Dharamshala - McLeodganj",
      desc: "Healing journey with culture, mountains and breathtaking Triund trek.",
      duration: "3D / 4N",
      location: "Dharamshala",
      price: "₹10,999",
      originalPrice: "₹13,999",
      discount: "21%",
      rating: 4.7,
      reviews: 97,
      includes: ["Hotel Stay", "Meals", "Trek Guide", "Transport"],
      highlights: ["Triund Trek", "Dalai Lama Temple", "Bhagsu Waterfall", "Tibetan Culture"],
      category: "Hill Station",
      groupSize: "4-12 people",
      bestTime: "Mar-Dec"
    },
    {
      id: 15,
      img: "bg-[url('/AA15.jpg')]",
      title: "Jibhi & Tirthan Valley",
      desc: "Soulful retreat with nature, gentle adventure and deep human connection.",
      duration: "3D / 4N",
      location: "Jibhi",
      price: "₹11,499",
      originalPrice: "₹14,999",
      discount: "23%",
      rating: 4.8,
      reviews: 65,
      includes: ["Homestay", "All Meals", "Activities", "Guide"],
      highlights: ["Jalori Pass", "Waterfall Trek", "River Fishing", "Bonfire Nights"],
      category: "Hill Station",
      groupSize: "4-8 people",
      bestTime: "Mar-Dec"
    }
  ];

  const handleCardClick = (trip) => {
    setSelectedTrip(trip);
    setShowDetails(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedTrip(null);
  };

  if (showDetails && selectedTrip) {
    return (
      <TripDetails trip={selectedTrip} onClose={closeDetails} />
    );
  }

  return (
    <div>
      <Topsection
        img="bg-[url('/A2.jpg')]"
        text1="Memories"
        text2="Journey"
        text3="Moments"
        text4="Our Photo Gallery"
        text5="Relive the beautiful moments from our journeys, sessions, and community gatherings."
        text6="Together"
        text7="Adventure"
      />
      
      <div className="trips-wrapper">
        {data.map((item) => (
          <TripCard key={item.id} {...item} onClick={() => handleCardClick(item)} />
        ))}
      </div>
      
      <div className="Maps">
        <Mapsearch />
      </div>
    </div>
  );
}

export default Trips;

/* ---------------- TRIP CARD ---------------- */
function TripCard({ img, title, desc, duration, location, price, originalPrice, discount, rating, reviews, onClick }) {
  return (
    <div className="trip-card" onClick={onClick}>
      <div className={`trip-img ${img}`}>
        <div className="card-overlay"></div>
        <IoHeart className="heart-icon" />
        
        {/* Discount Badge */}
        {discount && (
          <div className="discount-badge">
            <MdDiscount className="discount-icon" />
            <span>{discount}</span>
          </div>
        )}
        
        {/* Price Tag */}
        <div className="price-tag">
          <GiPriceTag className="price-icon" />
          <span className="current-price">{price}</span>
          {originalPrice && (
            <span className="original-price">{originalPrice}</span>
          )}
        </div>
      </div>

      <div className="trip-content">
        <div className="trip-header">
          <h2>{title}</h2>
          <div className="rating">
            <FaStar className="star-icon" />
            <span>{rating}</span>
            <span className="reviews">({reviews} reviews)</span>
          </div>
        </div>

        <p className="desc">{desc}</p>

        <div className="info">
          <span>
            <FaClock /> {duration}
          </span>
          <span>
            <FaMapMarkedAlt /> {location}
          </span>
        </div>

        <button className="explore-btn">
          View Details & Pricing →
        </button>
      </div>
    </div>
  );
}

/* ---------------- TRIP DETAILS PAGE ---------------- */
// TripDetails component को ये code से replace करें:

/* ---------------- TRIP DETAILS PAGE ---------------- */
function TripDetails({ trip, onClose }) {
  const [selectedOption, setSelectedOption] = useState("standard");
  const [bookingLoading, setBookingLoading] = useState(false);
  
  // Mock booking function
  const mockBookTrip = async (tripData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Save to localStorage for demo
        const bookings = JSON.parse(localStorage.getItem('demo_bookings') || '[]');
        bookings.push({
          ...tripData,
          bookingId: Date.now(),
          status: 'pending',
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('demo_bookings', JSON.stringify(bookings));
        resolve({ success: true, bookingId: Date.now() });
      }, 1500);
    });
  };

  const pricingOptions = [
    {
      id: "standard",
      name: "Standard Package",
      price: trip.price,
      description: "All inclusive basic package",
      features: ["Accommodation", "Meals", "Transport", "Sightseeing", "Basic Guide"]
    },
    {
      id: "premium",
      name: "Premium Package",
      price: `₹${parseInt(trip.price.replace('₹', '').replace(',', '')) * 1.3}`,
      description: "Luxury experience with extras",
      features: ["Luxury Accommodation", "All Meals", "Private Transport", "Expert Guide", "Spa Access", "Priority Entry"]
    },
    {
      id: "group",
      name: "Group Discount",
      price: `₹${parseInt(trip.price.replace('₹', '').replace(',', '')) * 0.85}`,
      description: "For groups of 6+ people",
      features: ["15% Group Discount", "Dedicated Guide", "Custom Itinerary", "Group Activities"]
    }
  ];

  const handleBookNow = async () => {
    const selectedPackage = pricingOptions.find(opt => opt.id === selectedOption);
    
    const bookingData = {
      tripId: trip.id,
      tripTitle: trip.title,
      package: selectedPackage.name,
      price: selectedPackage.price,
      date: new Date().toLocaleDateString(),
      duration: trip.duration,
      location: trip.location
    };
    
    setBookingLoading(true);
    
    try {
      const result = await mockBookTrip(bookingData);
      alert(`✅ Booking Successful!\n\nBooking ID: ${result.bookingId}\nTrip: ${trip.title}\nPackage: ${selectedPackage.name}\nPrice: ${selectedPackage.price}\n\nWe'll contact you soon for confirmation.`);
      onClose(); // Close details page
    } catch (error) {
      alert('❌ Booking failed. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="trip-details-page">
      <button className="back-btn" onClick={onClose}>
        <FaArrowLeft /> Back to Trips
      </button>

      <div className="trip-hero">
        <div className={`hero-img ${trip.img.replace('bg-[url(', '').replace(')]', '')}`}></div>
        <div className="hero-content">
          <div className="hero-badges">
            <span className="category-badge">{trip.category}</span>
            <div className="discount-badge-large">
              <MdDiscount /> {trip.discount} OFF
            </div>
          </div>
          <h1>{trip.title}</h1>
          <div className="hero-meta">
            <span><FaClock /> {trip.duration}</span>
            <span><FaMapMarkedAlt /> {trip.location}</span>
            <span><FaUsers /> {trip.groupSize}</span>
            <span>Best Time: {trip.bestTime}</span>
          </div>
          <div className="hero-rating">
            <FaStar className="star-icon-filled" />
            <span className="rating-value">{trip.rating}</span>
            <span className="reviews-count">({trip.reviews} reviews)</span>
          </div>
        </div>
      </div>

      <div className="trip-details-container">
        <div className="details-left">
          <section className="description-section">
            <h2>Trip Description</h2>
            <p>{trip.desc}</p>
          </section>

          <section className="highlights-section">
            <h2>Trip Highlights</h2>
            <div className="highlights-grid">
              {trip.highlights.map((highlight, index) => (
                <div key={index} className="highlight-item">
                  <div className="highlight-icon">✓</div>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="includes-section">
            <h2>What's Included</h2>
            <div className="includes-grid">
              {trip.includes.map((item, index) => (
                <div key={index} className="include-item">
                  <div className="include-icon">✓</div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="details-right">
          <div className="pricing-card">
            <div className="pricing-header">
              <h3>Select Your Package</h3>
              <div className="price-display">
                <span className="original-price-large">{trip.originalPrice}</span>
                <span className="current-price-large">{trip.price}</span>
                <span className="save-text">Save {trip.discount}</span>
              </div>
            </div>

            <div className="pricing-options">
              {pricingOptions.map((option) => (
                <div 
                  key={option.id}
                  className={`pricing-option ${selectedOption === option.id ? 'selected' : ''}`}
                  onClick={() => setSelectedOption(option.id)}
                >
                  <div className="option-header">
                    <div className="option-selector">
                      <div className={`selector-dot ${selectedOption === option.id ? 'selected' : ''}`}></div>
                    </div>
                    <div className="option-info">
                      <h4>{option.name}</h4>
                      <p className="option-desc">{option.description}</p>
                    </div>
                    <div className="option-price">
                      <span className="price-amount">{option.price}</span>
                      <span className="price-per">per person</span>
                    </div>
                  </div>
                  <div className="option-features">
                    {option.features.map((feature, idx) => (
                      <span key={idx} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pricing-actions">
              <button className="wishlist-btn">
                <IoHeart /> Add to Wishlist
              </button>
              <button 
                className="book-now-btn" 
                onClick={handleBookNow}
                disabled={bookingLoading}
              >
                {bookingLoading ? 'Processing...' : 'Book Now'}
              </button>
            </div>

            <div className="discount-note">
              <FaTag className="tag-icon" />
              <span>Use code <strong>TRAVEL20</strong> for extra 20% off on first booking!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}