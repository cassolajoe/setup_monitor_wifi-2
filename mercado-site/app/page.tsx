import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-500 text-white">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Economia, Qualidade e Praticidade Perto de Você
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-50">
              Os melhores produtos com preços que cabem no seu bolso. Faça seu pedido online e receba em casa!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/ofertas"
                className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition text-center"
              >
                🏷️ Ver Ofertas
              </Link>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition text-center"
              >
                💬 Falar no WhatsApp
              </a>
              <Link
                href="/pedidos"
                className="bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-800 transition text-center"
              >
                🛒 Pedir Online
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-6xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Preços Justos</h3>
              <p className="text-gray-600">
                Ofertas diárias e preços que cabem no seu orçamento
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🥬</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Produtos Frescos</h3>
              <p className="text-gray-600">
                Hortifruti, carnes e pães fresquinhos todos os dias
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Atendimento Rápido</h3>
              <p className="text-gray-600">
                Compre online e receba em casa ou retire na loja
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Offers */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">🔥 Ofertas da Semana</h2>
            <p className="text-xl text-gray-600">Aproveite os melhores preços!</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Offer Card 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="bg-red-500 text-white text-center py-2 font-bold">
                -30% OFF
              </div>
              <div className="p-6">
                <div className="text-5xl text-center mb-4">🍎</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Maçã Argentina</h3>
                <p className="text-gray-600 mb-4">Kg</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-400 line-through">R$ 12,90</span>
                  <span className="text-3xl font-bold text-red-600">R$ 8,99</span>
                </div>
              </div>
            </div>

            {/* Offer Card 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="bg-red-500 text-white text-center py-2 font-bold">
                -25% OFF
              </div>
              <div className="p-6">
                <div className="text-5xl text-center mb-4">🥩</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Picanha Premium</h3>
                <p className="text-gray-600 mb-4">Kg</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-400 line-through">R$ 59,90</span>
                  <span className="text-3xl font-bold text-red-600">R$ 44,90</span>
                </div>
              </div>
            </div>

            {/* Offer Card 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="bg-red-500 text-white text-center py-2 font-bold">
                -20% OFF
              </div>
              <div className="p-6">
                <div className="text-5xl text-center mb-4">🍞</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Pão Francês</h3>
                <p className="text-gray-600 mb-4">Kg</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-400 line-through">R$ 14,90</span>
                  <span className="text-3xl font-bold text-red-600">R$ 11,90</span>
                </div>
              </div>
            </div>

            {/* Offer Card 4 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="bg-red-500 text-white text-center py-2 font-bold">
                -35% OFF
              </div>
              <div className="p-6">
                <div className="text-5xl text-center mb-4">🥤</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Refrigerante 2L</h3>
                <p className="text-gray-600 mb-4">Unidade</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-400 line-through">R$ 8,90</span>
                  <span className="text-3xl font-bold text-red-600">R$ 5,79</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              href="/ofertas"
              className="inline-block bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-700 transition"
            >
              Ver Todas as Ofertas →
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Nossos Setores</h2>
            <p className="text-xl text-gray-600">Tudo o que você precisa em um só lugar</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <Link href="/produtos#hortifruti" className="bg-green-50 p-6 rounded-lg text-center hover:bg-green-100 transition">
              <div className="text-5xl mb-3">🥬</div>
              <h3 className="font-bold text-gray-800">Hortifruti</h3>
            </Link>
            <Link href="/produtos#acougue" className="bg-red-50 p-6 rounded-lg text-center hover:bg-red-100 transition">
              <div className="text-5xl mb-3">🥩</div>
              <h3 className="font-bold text-gray-800">Açougue</h3>
            </Link>
            <Link href="/produtos#padaria" className="bg-yellow-50 p-6 rounded-lg text-center hover:bg-yellow-100 transition">
              <div className="text-5xl mb-3">🍞</div>
              <h3 className="font-bold text-gray-800">Padaria</h3>
            </Link>
            <Link href="/produtos#mercearia" className="bg-orange-50 p-6 rounded-lg text-center hover:bg-orange-100 transition">
              <div className="text-5xl mb-3">🛒</div>
              <h3 className="font-bold text-gray-800">Mercearia</h3>
            </Link>
            <Link href="/produtos#bebidas" className="bg-blue-50 p-6 rounded-lg text-center hover:bg-blue-100 transition">
              <div className="text-5xl mb-3">🥤</div>
              <h3 className="font-bold text-gray-800">Bebidas</h3>
            </Link>
            <Link href="/produtos#limpeza" className="bg-purple-50 p-6 rounded-lg text-center hover:bg-purple-100 transition">
              <div className="text-5xl mb-3">🧼</div>
              <h3 className="font-bold text-gray-800">Limpeza</h3>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Faça Seu Pedido Agora!</h2>
          <p className="text-xl mb-8 text-green-50">
            Receba em casa ou retire na loja. Rápido, fácil e seguro.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pedidos"
              className="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition"
            >
              🛒 Fazer Pedido Online
            </Link>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-800 transition"
            >
              💬 Pedir pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">O Que Nossos Clientes Dizem</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-2xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-gray-600 mb-4">
                "Melhor mercado da região! Produtos frescos e preços justos. Recomendo!"
              </p>
              <p className="font-bold text-gray-800">Maria Silva</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-2xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-gray-600 mb-4">
                "Atendimento excelente e entrega rápida. Virei cliente fiel!"
              </p>
              <p className="font-bold text-gray-800">João Santos</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-2xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-gray-600 mb-4">
                "Adoro fazer compras aqui. Sempre tem promoções e produtos de qualidade!"
              </p>
              <p className="font-bold text-gray-800">Ana Costa</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
