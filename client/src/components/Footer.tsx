import { Mail, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="hero-gradient text-primary-foreground mt-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="CrisisCred Logo" className="h-10 w-auto drop-shadow-lg" />
              <span className="text-2xl font-bold">CrisisCred</span>
            </div>
            <p className="text-lg text-primary-foreground/90 font-medium mb-4">
              Stop Rumors. Start Facts.
            </p>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Real-time fact-checking for India, powered by AI
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3 text-primary-foreground/80">
              <li>
                <Link to="/" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block text-base">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/advisories" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block text-base">
                  Public Advisories
                </Link>
              </li>
              <li>
                <Link to="/authorities" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block text-base">
                  For Authorities
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block text-base">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Legal</h3>
            <ul className="space-y-3 text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block text-base">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block text-base">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block text-base">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Connect With Us</h3>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 p-3 rounded-xl transition-all duration-300 hover:scale-110 hover:rotate-6"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 p-3 rounded-xl transition-all duration-300 hover:scale-110 hover:rotate-6"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center gap-2 text-base text-primary-foreground/90">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:contact@crisiscred.org" className="hover:text-primary-foreground transition-colors">
                  contact@crisiscred.org
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/80 text-base">
            &copy; {new Date().getFullYear()} CrisisCred. All rights reserved. Built with ❤️ for India.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
