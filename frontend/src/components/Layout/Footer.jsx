import { FaFacebook, FaInstagram, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";


function Footer() {
  return (
    <footer className="bg-white text-gray-800 border-t border-gray-300 w-screen flex flex-col justify-center items-center ">

      {/* Footer Top */}
  <div className="container w-10/12 mx-auto px-8 md:px-24 lg:px-32 py-16 flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between gap-12 text-center md:text-left">

  {/* Company Info */}
  <div className="w-full md:w-1/3">
    <h2 className="text-3xl font-bold text-[#00ffa2] mb-4">Turo</h2>
    <p className="text-gray-600 mb-6 max-w-xs mx-auto md:mx-0">
      Transformative journeys that heal your soul.
    </p>
    <ul className="space-y-3 text-gray-600">
      <li className="flex items-center justify-center md:justify-start gap-2">
        <FaPhoneAlt className="min-w-[16px]" />
        <a href="tel:+919340259086" className="hover:text-[#00ffa2] transition-colors">+91 9340259086</a>
      </li>
      <li className="flex items-center justify-center md:justify-start gap-2">
        <MdEmail className="min-w-[16px]" />
        <a href="mailto:sunilkushwah774@gmail.com" className="hover:text-[#00ffa2] transition-colors">sunilkushwah774@gmail.com</a>
      </li>
      <li className="flex items-center justify-center md:justify-start gap-2">
        <FaLocationDot className="min-w-[16px]" /> 
        <span>MP, India</span>
      </li>
    </ul>
  </div>

  {/* Quick Links */}
  <div className="w-full md:w-1/4">
    <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
    <ul className="space-y-3">
      {["Home", "About", "Trips", "Sessions"].map(link => (
        <li key={link}>
          <a href="#" className="hover:text-[#00ffa2] transition-colors">{link}</a>
        </li>
      ))}
    </ul>
  </div>

  {/* Social Media */}
  <div className="w-full md:w-1/4">
    <h3 className="text-xl font-semibold mb-4">Connect With Us</h3>

    {/* Social Icons */}
    <div className="flex justify-center md:justify-start gap-4 mb-4">
      <a href="https://wa.me/+919340259086" target="_blank" rel="noopener noreferrer" 
         className="text-green-500 hover:text-green-400 transition-transform transform hover:scale-110 p-3 rounded-full bg-gray-100 shadow hover:shadow-lg">
        <FaWhatsapp />
      </a>
      <a href="https://www.instagram.com/reels/DGgHnmWToL7/" target="_blank" rel="noopener noreferrer"
         className="text-pink-500 hover:text-pink-400 transition-transform transform hover:scale-110 p-3 rounded-full bg-gray-100 shadow hover:shadow-lg">
        <FaInstagram />
      </a>
      <a href="https://www.facebook.com/profile.php?id=100025362140081" target="_blank" rel="noopener noreferrer"
         className="text-blue-600 hover:text-blue-500 transition-transform transform hover:scale-110 p-3 rounded-full bg-gray-100 shadow hover:shadow-lg">
        <FaFacebook />
      </a>
    </div>

    {/* Social Text Links */}
    <div className="space-y-2 text-sm text-gray-600">
      <p className="flex items-center justify-center md:justify-start gap-2">
        <FaWhatsapp className="text-green-500" />
        <a href="https://wa.me/+919340259086" target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
          WhatsApp: +91 9340259086
        </a>
      </p>
      <p className="flex items-center justify-center md:justify-start gap-2">
        <FaInstagram className="text-pink-500" />
        <a href="https://www.instagram.com/reels/DGgHnmWToL7/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400">
          Instagram Reel
        </a>
      </p>
      <p className="flex items-center justify-center md:justify-start gap-2">
        <FaFacebook className="text-blue-600" />
        <a href="https://www.facebook.com/profile.php?id=100025362140081" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
          Facebook: Sunil Kushwah
        </a>
      </p>
    </div>
  </div>

</div>


      {/* Footer Bottom */}
      <div className="border-t flex  border-gray-300 items-center justify-between py-6 text-gray-600 text-sm text-center  w-10/12 ">
        <p>© 2025 Turo. All rights reserved.</p>
        <div className="flex  flex-wrap items-center justify-center gap-3 mt-2 w-4/12 ">
          <a href="/privacy" className="hover:text-[#00ffa2] transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="/terms" className="hover:text-[#00ffa2] transition-colors">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
