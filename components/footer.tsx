'use client';

import Link from 'next/link';
import { Leaf, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary to-primary/90 text-white">
      {/* Main Footer Content */}
      <div className="px-6 sm:px-12 lg:px-24 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6" />
                <h3 className="text-lg font-bold">Bryan&apos;s Lawncare</h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                Premium lawn care and maintenance services for residential properties in Barrie and surrounding areas.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/" className="text-white/70 hover:text-white transition-colors duration-300">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-white/70 hover:text-white transition-colors duration-300">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-white/70 hover:text-white transition-colors duration-300">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-white/70 hover:text-white transition-colors duration-300">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-4">Our Services</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/services" className="text-white/70 hover:text-white transition-colors duration-300">
                    Lawn Care & Cutting
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-white/70 hover:text-white transition-colors duration-300">
                    Garbage Disposal
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-white/70 hover:text-white transition-colors duration-300">
                    Deweeding
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-white/70 hover:text-white transition-colors duration-300">
                    Snow Removal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Us</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/70">Phone</p>
                    <a
                      href="tel:416-627-7569"
                      className="text-white hover:text-white/80 transition-colors font-semibold"
                    >
                      416-627-7569
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/70">Email</p>
                    <a
                      href="mailto:info@bryanslawncare.com"
                      className="text-white hover:text-white/80 transition-colors font-semibold"
                    >
                      info@bryanslawncare.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/70">Location</p>
                    <p className="text-white font-semibold">
                      Barrie & Surrounding Areas
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/20 pt-8 mb-8">
            <div className="text-center">
              <p className="text-white/70 mb-4">
                Available Monday - Sunday for all your lawn care needs
              </p>
              <Link
                href="/contact"
                className="inline-block bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold transition-all"
              >
                Get Free Quote Today
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20 px-6 sm:px-12 lg:px-24 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-center md:text-left">
              &copy; {new Date().getFullYear()} Bryan&apos;s Lawncare and Maintenance. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
