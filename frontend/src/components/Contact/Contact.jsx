import React, { useState } from "react";
import "./Contact.css";

import { LuMessageCircleMore } from "react-icons/lu";
import {
  FaRegClock,
  FaRegHandshake,
  FaUsers,
  FaWhatsapp
} from "react-icons/fa";
import {
  MdEmail,
  MdLocationPin,
  MdOutlineLocalPhone
} from "react-icons/md";

import Topsection from "../Layout/Topsection";
import { Link } from "react-router-dom";


function Contact() {
  const [loading, setLoading] = useState(false);

  // Mock API function
  const mockSubmitContact = async (formData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Form submitted (Mock):', formData);
        resolve({ success: true, message: 'Message sent successfully! We will get back to you soon.' });
      }, 1500);
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Show loading
    setLoading(true);
    
    try {
      const result = await mockSubmitContact(data);
      alert(result.message);
      e.target.reset();
    } catch (error) {
      alert('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* TOP SECTION */}
      <Topsection
        img="bg-[url('/A3.jpg')] "
        text1="Connect"
        text2="Reach"
        text3="Talk"
        text4="Let's Connect"
        text5="We'd love to hear from you! Reach out through any of these channels and let's start a conversation."
        text6="Together"
        text7="Community"
      />

      {/* CHOOSE SECTION */}
      <section className="Choose">
        <p className="text-black text-2xl md:text-3xl font-semibold mb-8">
          Choose your preferred way to connect with us
        </p>

        <div className="socaldiv">
          {/* Phone Card */}
          <div className="socal phone-card">
            <div className="icon-container bg-blue-500">
              <MdOutlineLocalPhone className="text-3xl text-white" />
            </div>
            <h1 className="flex gap-2 justify-center items-center text-xl font-bold text-blue-500">
              Call Us
            </h1>
            <p className="text-gray-600 my-2 ">Instant Connection</p>
            <a 
              href="tel:+919340259086" 
              className="contact-btn phone-btn inline-block mt-4 rounded-lg font-medium transition-all duration-300 hover:scale-105"
            >
              +91 9340259086
            </a>
          </div>

          {/* Email Card */}
          <div className="socal email-card">
            <div className="icon-container   bg-yellow-500">
              <MdEmail className="text-3xl text-white " />
            </div>
            <h1 className="flex gap-2 justify-center items-center text-xl font-bold text-yellow-500">
              Email Us
            </h1>
            <p className="text-gray-600 my-2">Detailed Discussions</p>
            <a 
              href="mailto:sunilkushwah774@gmail.com" 
              className="contact-btn email-btn inline-block mt-4 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
            >
              sunilkushwah774@gmail.com
            </a>
          </div>

          {/* WhatsApp Card */}
          <div className="socal whatsapp-card">
            <div className="icon-container bg-green-500">
              <FaWhatsapp className="text-3xl text-white" />
            </div>
            <h1 className="flex gap-2 justify-center items-center text-xl font-bold text-green-500">
              WhatsApp
            </h1>
            <p className="text-gray-600 my-2">Quick Message</p>
            <a 
              href="https://wa.me/+919340259086" 
              target="_blank" 
              rel="noopener noreferrer"
              className="contact-btn whatsapp-btn inline-block mt-4 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
            >
              Chat with us
            </a>
          </div>
        </div>
      </section>

      {/* MESSAGE FORM */}
      <section className="Message text-black">
        <h1 className="text-2xl md:text-3xl font-semibold mb-4">
          We'd love to hear from you. Fill out the form below and we'll get back
          to you shortly.
        </h1>
        <p className="text-xl text-gray-600 mb-8">Send us a Message</p>

        <form className="messform flex flex-col gap-4" onSubmit={handleSubmit}>
          <input 
            className="SendMess" 
            placeholder="Full Name" 
            name="name"
            required 
            disabled={loading}
          />
          <input
            className="SendMess"
            type="email"
            placeholder="your@gmail.com"
            name="email"
            required
            disabled={loading}
          />
          <input
            className="SendMess"
            placeholder="What is this regarding?"
            name="subject"
            required
            disabled={loading}
          />

          <select className="SendMess" name="service" defaultValue="" disabled={loading}>
            <option value="" disabled>Select a service</option>
            <option value="strategy">Strategy & Planning</option>
            <option value="brand">Brand Experience</option>
            <option value="marketing">Digital Marketing</option>
            <option value="trip">Trip Booking</option>
            <option value="other">Other</option>
          </select>

          <textarea
            className="textMessage"
            placeholder="Tell us more..."
            rows="4"
            name="message"
            required
            disabled={loading}
          />

          <button 
            type="submit" 
            className="btn submit-btn bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Submit Message'}
          </button>
        </form>
      </section>

      {/* REACH SECTION */}
      <section className="Reach text-black">
        <h1 className="text-3xl md:text-4xl font-bold mb-12">Why Reach Out to Us?</h1>

        <div className="helps">
          <div className="hel1">
            <div className="icon-wrapper">
              <FaUsers className="text-blue-600 text-4xl" />
            </div>
            <h2 className="text-xl font-bold my-4">Personalized Guidance</h2>
            <p className="text-gray-600">Customized recommendations for your perfect journey.</p>
          </div>

          <div className="hel1">
            <div className="icon-wrapper">
              <LuMessageCircleMore className="text-green-600 text-4xl" />
            </div>
            <h2 className="text-xl font-bold my-4">Quick Responses</h2>
            <p className="text-gray-600">Fast answers to help you make informed decisions.</p>
          </div>

          <div className="hel1">
            <div className="icon-wrapper">
              <FaRegHandshake className="text-yellow-500 text-4xl" />
            </div>
            <h2 className="text-xl font-bold my-4">Community Support</h2>
            <p className="text-gray-600">Support before, during, and after your journey.</p>
          </div>
        </div>

        <h1 className="text-4xl font-bold mt-16 mb-8 visit">Visit Us</h1>

        <div className="info">
          <div className="info-con">
            <div className="icon-circle">
              <MdLocationPin className="text-red-600 text-2xl" />
            </div>
            <div className="cursor-pointer px-4 py-2 ">
              <h1 className="font-bold text-lg">Our Location</h1>
              <p className="text-gray-600">Bhopal, Madhya Pradesh, India</p>             
                <Link to='/maps' className="text-blue-600 hover:underline mt-2 inline-block cursor-pointer " > View on Google Maps</Link>
             
            </div>
          </div>

          <div className="info-con">
            <div className="icon-circle">
              <FaRegClock className="text-blue-600 text-2xl" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Office Hours</h1>
              <p className="text-gray-700">Mon–Sat: 10 AM – 7 PM</p>
              <p className="text-gray-700 text-sm mt-1">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="Questions">
        <h1 className="text-3xl md:text-4xl font-bold mb-12">Frequently Asked Questions</h1>

        <div className="Question1">
          <h1 className="text-lg font-semibold">How do I book a trip or session?</h1>
          <p className="text-gray-700 mt-2">Book via website, call, or WhatsApp.</p>
        </div>

        <div className="Question1">
          <h1 className="text-lg font-semibold">What is included in the packages?</h1>
          <p className="text-gray-700 mt-2">Accommodation, meals, guided activities, transport.</p>
        </div>

        <div className="Question1">
          <h1 className="text-lg font-semibold">Can I customize my journey?</h1>
          <p className="text-gray-700 mt-2">Yes! We design fully personalized experiences.</p>
        </div>

        <div className="Question1">
          <h1 className="text-lg font-semibold">What is your cancellation policy?</h1>
          <p className="text-gray-700 mt-2">30+ days prior usually gives full refund.</p>
        </div>
      </section>

    </div>
  );
}

export default Contact;