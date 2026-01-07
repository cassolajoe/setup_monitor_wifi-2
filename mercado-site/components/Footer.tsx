import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🛒</span>
              <h3 className="text-xl font-bold text-white">SuperMercado</h3>
            </div>
            <p className="text-sm text-gray-400">
              Economia, qualidade e praticidade perto de você. Seu mercado de confiança há mais de 20 anos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-green-400 transition">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-sm hover:text-green-400 transition">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/produtos" className="text-sm hover:text-green-400 transition">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="/ofertas" className="text-sm hover:text-green-400 transition">
                  Ofertas
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>(11) 9999-9999</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📧</span>
                <span>contato@supermercado.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span>Rua Exemplo, 123 - São Paulo</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Horário</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="font-medium text-white">Segunda a Sábado:</span>
                <br />
                <span className="text-gray-400">8h às 22h</span>
              </li>
              <li>
                <span className="font-medium text-white">Domingo:</span>
                <br />
                <span className="text-gray-400">8h às 20h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              © {currentYear} SuperMercado. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-green-400 transition"
                aria-label="Facebook"
              >
                📘
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-green-400 transition"
                aria-label="Instagram"
              >
                📷
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-green-400 transition"
                aria-label="WhatsApp"
              >
                💬
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
