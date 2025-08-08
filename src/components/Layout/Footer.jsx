import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import logo from "./logo.png"; // Adjust the path to your logo image
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#B41515] text-white">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Link to="/" className="flex items-center space-x-2">
                <img src={logo} alt="Logo" className="h-15 w-40" />
              </Link>
            </div>
            <p className="text-gray-300 mb-4">Talavera Suites, Jl. TB Simatupang No. 22-23 18th Floor, RT.1/RW.1, Cilandak Barat, Kec. Cilandak, Jakarta Selatan, DKI Jakarta, Indonesia 12560</p>
            <br />
            <p> Telp (021) 27811879 </p>
            <p> Fax (021) 27811879 </p>
            <p>
              {" "}
              Email: <a href="mailto:official@hastaricorp.com" />
              official@hastaricorp.com
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tentang Kami</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="/entities" className="text-gray-300 hover:text-white transition-colors">
                  Sejarah Kami
                </a>
              </li>
              <li>
                <a href="/media" className="text-gray-300 hover:text-white transition-colors">
                  Visi & Misi Hastari Corp
                </a>
              </li>
              <li>
                <a href="/career" className="text-gray-300 hover:text-white transition-colors">
                  Core Values
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Entitas</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-300">PT. Hastari Jaya Sentosa</span>
              </li>
              <li>
                <span className="text-gray-300">PT. Hastari Abhipraya Prima</span>
              </li>
              <li>
                <span className="text-gray-300">PT. Hastari Nawasena Energi</span>
              </li>
              <li>
                <span className="text-gray-300">PT. Hastari Perkaya Anugerah</span>
              </li>
              <li>
                <span className="text-gray-300">PT. Bodha Padma Nawadhya</span>
              </li>
              <li>
                <span className="text-gray-300">PT. Hastari Alam Makmur</span>
              </li>
              <li>
                <span className="text-gray-300">PT. Hastari Jeriji Bersatu</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Karir</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-gray-300">Bekerja di Hastari Corp</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-300">FAQ Seputar Karir Hastari Corp</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-300">Alur rekrutment Hastari Corp</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-300">Lowongan Kerja</span>
              </div>
            </div>
            <br />
            <h3 className="text-lg font-semibold mb-4">Media dan Informasi</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-gray-300">Berita</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-300">Buletin Perusahaan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t  mt-2 pt-2 flex flex-col sm:flex-row justify-between items-center text-sm text-white">
          {/* Kiri */}
          <p>Copyright © 2025 - All Rights Reserved</p>

          {/* Kanan */}
          <div className="flex items-center gap-2 mt-1 sm:mt-0">
            <span>Follow us</span>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-4 h-4 hover:text-white" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <Facebook className="w-4 h-4 hover:text-white" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <Twitter className="w-4 h-4 hover:text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
