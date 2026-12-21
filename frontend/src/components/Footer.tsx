import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import toast from "react-hot-toast";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Subscribed! Watch your inbox for exclusive deals.");
    setEmail("");
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-slate-200 dark:border-gray-800">
      {/* Newsletter Strip */}
      <div className="px-4 sm:px-6 md:px-[5%] lg:px-[10%] py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white dark:bg-gray-900 border border-slate-200/80 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white">
              Stay updated on new arrivals &amp; exclusive deals
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 mt-1">
              Subscribe to get notified about restocks, seasonal drops, and
              special offers.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full md:w-auto max-w-md gap-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 min-w-0 px-4 py-2.5 text-sm rounded-xl bg-gray-50 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 text-slate-800 dark:text-gray-100 placeholder:text-slate-400 focus:border-primary transition"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 active:scale-95 transition shrink-0 cursor-pointer"
            >
              <span>Subscribe</span>
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Main Dark Footer */}
      <div className="bg-inverse dark:bg-gray-900 text-gray-300 px-4 sm:px-6 md:px-[5%] lg:px-[10%] pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-3">
            <Link to="/" className="inline-block">
              <img
                src="/logo-white.png"
                alt="SWIFTSHOP"
                className="h-8 object-contain"
              />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Your ultimate destination for premium electronics, gaming gear,
              and everyday tech essentials.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/search" className="hover:text-white transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Account
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/signin" className="hover:text-white transition">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white transition">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-blue-400 shrink-0" />
                <span>contact@swiftshop.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-blue-400 shrink-0" />
                <span>+237 600 000 000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={15} className="text-blue-400 shrink-0" />
                <span>Cameroon</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} SWIFTSHOP. All rights reserved.
          </p>
          <p>Fast delivery &bull; Secure payments in FCFA</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
