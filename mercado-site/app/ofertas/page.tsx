import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ofertas e Promoções - SuperMercado',
  description: 'Confira as melhores ofertas e promoções do SuperMercado. Preços imperdíveis em todos os setores. Economize nas suas compras!',
};

export default function Ofertas() {
  const ofertas = [
    {
      id: 1,
      categoria: 'Hortifruti',
      emoji: '🍎',
      nome: 'Maçã Argentina',
      unidade: 'Kg',
      precoAntigo: 12.90,
      precoNovo: 8.99,
      desconto: 30,
      cor: 'red'
    },
    {
      id: 2,
      categoria: 'Açougue',
      emoji: '🥩',
      nome: 'Picanha Premium',
      unidade: 'Kg',
      precoAntigo: 59.90,
      precoNovo: 44.90,
      desconto: 25,
      cor: 'red'
    },
    {
      id: 3,
      categoria: 'Padaria',
      emoji: '🍞',
      nome: 'Pão Francês',
      unidade: 'Kg',
      precoAntigo: 14.90,
      precoNovo: 11.90,
      desconto: 20,
      cor: 'red'
    },
    {
      id: 4,
      categoria: 'Bebidas',
      emoji: '🥤',
      nome: 'Refrigerante 2L',
      unidade: 'Unidade',
      precoAntigo: 8.90,
      precoNovo: 5.79,
      desconto: 35,
      cor: 'red'
    },
    {
      id: 5,
      categoria: 'Hortifruti',
      emoji: '🍌',
      nome: 'Banana Prata',
      unidade: 'Kg',
      precoAntigo: 6.90,
      precoNovo: 4.99,
      desconto: 28,
      cor: 'red'
    },
    {
      id: 6,
      categoria: 'Açougue',
      emoji: '🍗',
      nome: 'Frango Inteiro',
      unidade: 'Kg',
      precoAntigo: 12.90,
      precoNovo: 9.90,
      desconto: 23,
      cor: 'red'
    },
    {
      id: 7,
      categoria: 'Mercearia',
      emoji: '🍚',
      nome: 'Arroz 5Kg',
      unidade: 'Pacote',
      precoAntigo: 29.90,
      precoNovo: 22.90,
      desconto: 23,
      cor: 'red'
    },
    {
      id: 8,
      categoria: 'Mercearia',
      emoji: '🫘',
      nome: 'Feijão Preto 1Kg',
      unidade: 'Pacote',
      precoAntigo: 9.90,
      precoNovo: 6.99,
      desconto: 29,
      cor: 'red'
    },
    {
      id: 9,
      categoria: 'Limpeza',
      emoji: '🧼',
      nome: 'Sabão em Pó 1Kg',
      unidade: 'Caixa',
      precoAntigo: 15.90,
      precoNovo: 11.90,
      desconto: 25,
      cor: 'red'
    },
    {
      id: 10,
      categoria: 'Bebidas',
      emoji: '🧃',
      nome: 'Suco de Laranja 1L',
      unidade: 'Unidade',
      precoAntigo: 7.90,
      precoNovo: 5.49,
      desconto: 31,
      cor: 'red'
    },
    {
      id: 11,
      categoria: 'Padaria',
      emoji: '🥐',
      nome: 'Croissant',
      unidade: 'Unidade',
      precoAntigo: 4.50,
      precoNovo: 2.99,
      desconto: 34,
      cor: 'red'
    },
    {
      id: 12,
      categoria: 'Hortifruti',
      emoji: '🥕',
      nome: 'Cenoura',
      unidade: 'Kg',
      precoAntigo: 5.90,
      precoNovo: 3.99,
      desconto: 32,
      cor: 'red'
    }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-red-600 to-red-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">🔥 Ofertas Imperdíveis</h1>
          <p className="text-xl text-red-50">Economize nas suas compras com nossas promoções!</p>
        </div>
      </section>

      {/* Offers Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Promoções da Semana</h2>
            <p className="text-xl text-gray-600">Aproveite enquanto durar o estoque!</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ofertas.map((oferta) => (
              <div key={oferta.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all hover:scale-105">
                <div className="bg-red-500 text-white text-center py-2 font-bold">
                  -{oferta.desconto}% OFF
                </div>
                <div className="p-6">
                  <div className="text-5xl text-center mb-4">{oferta.emoji}</div>
                  <div className="text-xs text-gray-500 mb-1 text-center">{oferta.categoria}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">{oferta.nome}</h3>
                  <p className="text-gray-600 mb-4 text-center text-sm">{oferta.unidade}</p>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="text-gray-400 line-through text-sm">
                      R$ {oferta.precoAntigo.toFixed(2)}
                    </span>
                    <span className="text-3xl font-bold text-red-600">
                      R$ {oferta.precoNovo.toFixed(2)}
                    </span>
                  </div>
                  <a
                    href={`https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20comprar%20${encodeURIComponent(oferta.nome)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-green-600 text-white text-center py-3 rounded-lg font-bold hover:bg-green-700 transition"
                  >
                    💬 Pedir no WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Flyer */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">📰 Encarte Semanal</h2>
            <p className="text-lg text-gray-600 mb-8">
              Confira todas as ofertas da semana no nosso encarte digital. Novas promoções toda segunda-feira!
            </p>
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-300 p-12 rounded-lg shadow-lg">
              <div className="text-6xl mb-4">🏷️</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">Ofertas Válidas</h3>
              <p className="text-xl text-gray-700 mb-6">
                De 06/01 a 12/01/2026
              </p>
              <p className="text-gray-700 mb-6">
                Não perca! Ofertas válidas enquanto durarem os estoques.
              </p>
              <a
                href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20receber%20o%20encarte%20semanal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition"
              >
                💬 Receber Encarte no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Offers */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Ofertas por Categoria</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <a href="#hortifruti" className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-2">🥬</div>
              <h3 className="font-bold text-gray-800 text-sm">Hortifruti</h3>
              <p className="text-xs text-red-600 font-bold">Até 32% OFF</p>
            </a>
            <a href="#acougue" className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-2">🥩</div>
              <h3 className="font-bold text-gray-800 text-sm">Açougue</h3>
              <p className="text-xs text-red-600 font-bold">Até 25% OFF</p>
            </a>
            <a href="#padaria" className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-2">🍞</div>
              <h3 className="font-bold text-gray-800 text-sm">Padaria</h3>
              <p className="text-xs text-red-600 font-bold">Até 34% OFF</p>
            </a>
            <a href="#mercearia" className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-2">🛒</div>
              <h3 className="font-bold text-gray-800 text-sm">Mercearia</h3>
              <p className="text-xs text-red-600 font-bold">Até 29% OFF</p>
            </a>
            <a href="#bebidas" className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-2">🥤</div>
              <h3 className="font-bold text-gray-800 text-sm">Bebidas</h3>
              <p className="text-xs text-red-600 font-bold">Até 35% OFF</p>
            </a>
            <a href="#limpeza" className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-2">🧼</div>
              <h3 className="font-bold text-gray-800 text-sm">Limpeza</h3>
              <p className="text-xs text-red-600 font-bold">Até 25% OFF</p>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Aproveite as Ofertas!</h2>
          <p className="text-xl mb-8 text-green-50">
            Faça seu pedido agora e economize
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/pedidos"
              className="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition"
            >
              🛒 Fazer Pedido Online
            </a>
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
    </div>
  );
}
