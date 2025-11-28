import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Globe, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              O Destino de Experiências Inesquecíveis
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Com mais de 20 anos no mercado do turismo, a FRT Operadora oferece
              aos nossos fornecedores e agentes de viagens parceiros um
              atendimento excepcional e rápido.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apresentacao">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 w-full sm:w-auto"
                >
                  Conhecer a FRT
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/manuais">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-blue-700 w-full sm:w-auto"
                >
                  Acessar Manuais
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Por que escolher a FRT?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Destinos Globais
              </h3>
              <p className="text-gray-600">
                Acesso a diversos destinos internacionais com pacotes
                personalizados e experiências únicas.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Atendimento Excepcional
              </h3>
              <p className="text-gray-600">
                Equipe dedicada pronta para atender agentes de viagens e
                fornecedores com rapidez e profissionalismo.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Tecnologia Avançada
              </h3>
              <p className="text-gray-600">
                Plataforma moderna e intuitiva para facilitar a venda e
                gerenciamento de pacotes turísticos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">
            Pronto para começar sua jornada?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Explore nossas abas de navegação para conhecer mais sobre a FRT e
            acessar os manuais para novos funcionários.
          </p>
          <Link href="/apresentacao">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              Explorar Agora
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
