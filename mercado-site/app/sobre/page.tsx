import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre Nós - SuperMercado',
  description: 'Conheça a história do SuperMercado, nossa missão, visão e valores. Mais de 20 anos servindo a comunidade com qualidade e preços justos.',
};

export default function Sobre() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-green-600 to-green-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Sobre Nós</h1>
          <p className="text-xl text-green-50">Conheça nossa história e nossos valores</p>
        </div>
      </section>

      {/* History */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Nossa História</h2>
              <div className="text-6xl mb-6">🏪</div>
            </div>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-6 text-lg leading-relaxed">
                Fundado há mais de 20 anos, o <strong>SuperMercado</strong> nasceu do sonho de uma família em oferecer produtos de qualidade com preços justos para a comunidade local.
              </p>
              <p className="mb-6 text-lg leading-relaxed">
                O que começou como uma pequena mercearia de bairro cresceu e se transformou em um dos mercados mais queridos da região, sempre mantendo o compromisso com a excelência no atendimento e a proximidade com nossos clientes.
              </p>
              <p className="mb-6 text-lg leading-relaxed">
                Hoje, contamos com uma equipe dedicada de mais de 50 colaboradores, todos comprometidos em proporcionar a melhor experiência de compra para você e sua família.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4 text-center">🎯</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Missão</h3>
              <p className="text-gray-600 text-center">
                Oferecer produtos de qualidade com preços acessíveis, proporcionando uma experiência de compra agradável e conveniente para toda a família.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4 text-center">👁️</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Visão</h3>
              <p className="text-gray-600 text-center">
                Ser o mercado de referência na região, reconhecido pela qualidade dos produtos, atendimento excepcional e compromisso com a comunidade.
              </p>
            </div>

            {/* Values */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl mb-4 text-center">💎</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Valores</h3>
              <ul className="text-gray-600 space-y-2">
                <li>✓ Qualidade em primeiro lugar</li>
                <li>✓ Preços justos e honestos</li>
                <li>✓ Respeito ao cliente</li>
                <li>✓ Compromisso com a comunidade</li>
                <li>✓ Sustentabilidade</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Nossos Diferenciais</h2>
            <p className="text-xl text-gray-600">O que nos torna especiais</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="text-6xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Preço Justo</h3>
              <p className="text-gray-600">
                Ofertas diárias e preços competitivos em todos os produtos
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🥬</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Produtos Frescos</h3>
              <p className="text-gray-600">
                Hortifruti, carnes e pães fresquinhos todos os dias
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Atendimento Rápido</h3>
              <p className="text-gray-600">
                Equipe treinada para atender você com agilidade
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🚚</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Entrega Rápida</h3>
              <p className="text-gray-600">
                Delivery eficiente para sua comodidade
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Nossa Equipe</h2>
            <p className="text-xl text-gray-600">Profissionais dedicados ao seu atendimento</p>
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-6xl mb-6">👥</div>
            <p className="text-lg text-gray-600 mb-8">
              Contamos com uma equipe de mais de 50 colaboradores treinados e comprometidos em oferecer o melhor atendimento. Cada membro da nossa equipe é parte fundamental do nosso sucesso e trabalha diariamente para garantir sua satisfação.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-4xl mb-2">👨‍💼</div>
                <p className="font-bold text-gray-800">Gerência</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-4xl mb-2">🥩</div>
                <p className="font-bold text-gray-800">Açougue</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-4xl mb-2">🍞</div>
                <p className="font-bold text-gray-800">Padaria</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-4xl mb-2">💳</div>
                <p className="font-bold text-gray-800">Caixas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Venha Nos Conhecer!</h2>
          <p className="text-xl mb-8 text-green-50">
            Estamos prontos para atender você e sua família
          </p>
          <a
            href="/contato"
            className="inline-block bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition"
          >
            Entre em Contato
          </a>
        </div>
      </section>
    </div>
  );
}
