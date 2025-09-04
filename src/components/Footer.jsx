import React from 'react'
import {Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  return (
    <div>
       <footer id="contact" className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold" style={{fontFamily: 'Playfair Display, serif'}}>
                Valencia Greek Yogurt
              </h3>
              <p className="text-blue-200 leading-relaxed">
                Authentic Mediterranean yogurt crafted with tradition and passion for over a century.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-blue-200 hover:text-white transition-colors">Home</a>
                <a href="#products" className="block text-blue-200 hover:text-white transition-colors">Products</a>
                <a href="#about" className="block text-blue-200 hover:text-white transition-colors">About Us</a>
                <a href="#contact" className="block text-blue-200 hover:text-white transition-colors">Contact</a>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-blue-300" />
                  <span className="text-blue-200">+234 12345 43</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-blue-300" />
                  <span className="text-blue-200">hello@valenciayogurt.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin size={18} className="text-blue-300" />
                  <span className="text-blue-200">Valencia, nigeria</span>
                </div>
              </div>
            </div>

    
          </div>

          {/* Social Media & Copyright */}
          <div className="border-t border-blue-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <Instagram className="w-6 h-6 text-blue-300 hover:text-white cursor-pointer transition-colors" />
              <Facebook className="w-6 h-6 text-blue-300 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-blue-300 hover:text-white cursor-pointer transition-colors" />
            </div>
            <p className="text-blue-200 text-sm">
              © 2024 Valencia Greek Yogurt. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
