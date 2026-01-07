import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Produtos - SuperMercado',
  description: 'Confira todos os nossos setores: Hortifruti, Açougue, Padaria, Mercearia, Bebidas e Higiene & Limpeza. Produtos de qualidade para toda a família.',
};

export default function Produtos() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-green-600 to-green-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Nossos Produtos</h1>
          <p className="text-xl text-green-50">Tudo o que você precisa em um só lugar</p>
        </div>
      </section>

      {/* Hortifruti */}
      <section id="hortifruti" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="md:w-1/2">
              <div className="text-7xl mb-4">🥬</div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Hortifruti</h2>
              <p className="text-lg text-gray-600 mb-4">
                Frutas, verduras e legumes fresquinhos todos os dias. Selecionamos os melhores produtos direto dos produtores para garantir qualidade e frescor na sua mesa.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Frutas da estação</li>
                <li>✓ Verduras e legumes frescos</li>
                <li>✓ Produtos orgânicos</li>
                <li>✓ Temperos naturais</li>
              </ul>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-green-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🍎</div>
                <p className="font-bold text-gray-800">Frutas</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🥕</div>
                <p className="font-bold text-gray-800">Legumes</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🥗</div>
                <p className="font-bold text-gray-800">Verduras</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🌿</div>
                <p className="font-bold text-gray-800">Orgânicos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Açougue */}
      <section id="acougue" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-12">
            <div className="md:w-1/2">
              <div className="text-7xl mb-4">🥩</div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Açougue</h2>
              <p className="text-lg text-gray-600 mb-4">
                Carnes nobres e cortes especiais preparados por açougueiros experientes. Qualidade garantida e cortes personalizados conforme sua preferência.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Carnes bovinas premium</li>
                <li>✓ Aves frescas</li>
                <li>✓ Suínos selecionados</li>
                <li>✓ Cortes especiais sob encomenda</li>
              </ul>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-red-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🥩</div>
                <p className="font-bold text-gray-800">Bovina</p>
              </div>
              <div className="bg-red-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🍗</div>
                <p className="font-bold text-gray-800">Aves</p>
              </div>
              <div className="bg-red-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🥓</div>
                <p className="font-bold text-gray-800">Suína</p>
              </div>
              <div className="bg-red-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🌭</div>
                <p className="font-bold text-gray-800">Embutidos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Padaria */}
      <section id="padaria" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="md:w-1/2">
              <div className="text-7xl mb-4">🍞</div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Padaria</h2>
              <p className="text-lg text-gray-600 mb-4">
                Pães quentinhos e produtos de confeitaria feitos diariamente. O aroma de pão fresco que você adora, todos os dias.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Pães frescos diários</li>
                <li>✓ Bolos e tortas</li>
                <li>✓ Salgados assados</li>
                <li>✓ Produtos integrais</li>
              </ul>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-yellow-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🥖</div>
                <p className="font-bold text-gray-800">Pães</p>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🎂</div>
                <p className="font-bold text-gray-800">Bolos</p>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🥐</div>
                <p className="font-bold text-gray-800">Salgados</p>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🍪</div>
                <p className="font-bold text-gray-800">Biscoitos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mercearia */}
      <section id="mercearia" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-12">
            <div className="md:w-1/2">
              <div className="text-7xl mb-4">🛒</div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Mercearia</h2>
              <p className="text-lg text-gray-600 mb-4">
                Produtos essenciais para o dia a dia da sua casa. Marcas de confiança com os melhores preços.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Arroz, feijão e grãos</li>
                <li>✓ Massas e molhos</li>
                <li>✓ Enlatados e conservas</li>
                <li>✓ Temperos e condimentos</li>
              </ul>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-orange-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🍚</div>
                <p className="font-bold text-gray-800">Grãos</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🍝</div>
                <p className="font-bold text-gray-800">Massas</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🥫</div>
                <p className="font-bold text-gray-800">Enlatados</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🧂</div>
                <p className="font-bold text-gray-800">Temperos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bebidas */}
      <section id="bebidas" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="md:w-1/2">
              <div className="text-7xl mb-4">🥤</div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Bebidas</h2>
              <p className="text-lg text-gray-600 mb-4">
                Ampla variedade de bebidas para todas as ocasiões. Sempre geladas e com os melhores preços.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Refrigerantes e sucos</li>
                <li>✓ Águas e isotônicos</li>
                <li>✓ Cervejas e vinhos</li>
                <li>✓ Bebidas quentes</li>
              </ul>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🥤</div>
                <p className="font-bold text-gray-800">Refrigerantes</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🧃</div>
                <p className="font-bold text-gray-800">Sucos</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🍺</div>
                <p className="font-bold text-gray-800">Cervejas</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">☕</div>
                <p className="font-bold text-gray-800">Cafés</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Higiene e Limpeza */}
      <section id="limpeza" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-12">
            <div className="md:w-1/2">
              <div className="text-7xl mb-4">🧼</div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Higiene e Limpeza</h2>
              <p className="text-lg text-gray-600 mb-4">
                Produtos de higiene pessoal e limpeza para manter sua casa sempre limpa e sua família saudável.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Produtos de limpeza</li>
                <li>✓ Higiene pessoal</li>
                <li>✓ Papel higiênico e toalhas</li>
                <li>✓ Fraldas e absorventes</li>
              </ul>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="bg-purple-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🧽</div>
                <p className="font-bold text-gray-800">Limpeza</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🧴</div>
                <p className="font-bold text-gray-800">Higiene</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🧻</div>
                <p className="font-bold text-gray-800">Papel</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg text-center">
                <div className="text-5xl mb-2">🧷</div>
                <p className="font-bold text-gray-800">Bebê</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Encontre Tudo o Que Precisa!</h2>
          <p className="text-xl mb-8 text-green-50">
            Faça seu pedido online ou visite nossa loja
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/pedidos"
              className="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition"
            >
              🛒 Fazer Pedido
            </a>
            <a
              href="/ofertas"
              className="bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-800 transition"
            >
              🏷️ Ver Ofertas
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
