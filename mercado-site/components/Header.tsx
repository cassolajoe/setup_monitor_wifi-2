'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-3xl">🛒</span>
            <div>
              <h1 className="text-2xl font-bold text-green-600">SuperMercado</h1>
              <p className="text-xs text-gray-600">Economia e Qualidade</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-green-600 font-medium transition">
              Início
            </Link>
            <Link href="/sobre" className="text-gray-700 hover:text-green-600 font-medium transition">
              Sobre
            </Link>
            <Link href="/produtos" className="text-gray-700 hover:text-green-600 font-medium transition">
              Produtos
            </Link>
            <Link href="/ofertas" className="text-gray-700 hover:text-green-600 font-medium transition">
              Ofertas
            </Link>
            <Link href="/pedidos" className="text-gray-700 hover:text-green-600 font-medium transition">
              Pedidos Online
            </Link>
            <Link href="/contato" className="text-gray-700 hover:text-green-600 font-medium transition">
              Contato
            </Link>
          </nav>

          {/* CTA Button Desktop */}
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
          >
            <span>💬</span>
            <span>WhatsApp</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 px-4 rounded transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </Link>
            <Link
              href="/sobre"
              className="block py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 px-4 rounded transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre
            </Link>
            <Link
              href="/produtos"
              className="block py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 px-4 rounded transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Produtos
            </Link>
            <Link
              href="/ofertas"
              className="block py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 px-4 rounded transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Ofertas
            </Link>
            <Link
              href="/pedidos"
              className="block py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 px-4 rounded transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Pedidos Online
            </Link>
            <Link
              href="/contato"
              className="block py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 px-4 rounded transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </Link>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-white bg-green-600 hover:bg-green-700 px-4 rounded transition text-center"
            >
              💬 WhatsApp
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
