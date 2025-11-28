import { Card } from "@/components/ui/card";
import { Award, Target, Heart, Briefcase } from "lucide-react";

export default function Apresentacao() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Apresentação da FRT Operadora
          </h1>
          <p className="text-lg text-blue-100">
            Conheça a história, missão e valores que nos guiam há mais de 20 anos
            no mercado do turismo.
          </p>
        </div>
      </section>

      {/* Sobre a Empresa */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Sobre a FRT</h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p>
              A FRT Operadora é uma das maiores operadoras de turismo do Brasil,
              com sede em Foz do Iguaçu, Paraná. Fundada em 2001, a empresa
              consolidou-se como referência no mercado turístico, oferecendo
              soluções inovadoras e personalizadas para agentes de viagens e
              fornecedores.
            </p>
            <p>
              Com mais de 20 anos de experiência, a FRT Operadora construiu uma
              reputação sólida baseada em confiabilidade, qualidade de serviço e
              inovação tecnológica. Nossa equipe dedicada trabalha
              incansavelmente para proporcionar experiências inesquecíveis aos
              nossos clientes.
            </p>
            <p>
              Somos especialistas em destinos nacionais e internacionais,
              oferecendo desde pacotes turísticos tradicionais até experiências
              exclusivas e personalizadas. Nossa plataforma tecnológica moderna
              facilita a venda, gerenciamento e acompanhamento de reservas.
            </p>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-gray-900 text-center">
            Missão, Visão e Valores
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Missão */}
            <Card className="p-8 border-l-4 border-l-blue-600">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">Missão</h3>
              </div>
              <p className="text-gray-700">
                Oferecer soluções turísticas inovadoras e de qualidade,
                proporcionando experiências inesquecíveis aos nossos clientes,
                parceiros e colaboradores.
              </p>
            </Card>

            {/* Visão */}
            <Card className="p-8 border-l-4 border-l-green-600">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-green-600" />
                <h3 className="text-xl font-semibold text-gray-900">Visão</h3>
              </div>
              <p className="text-gray-700">
                Ser a operadora turística mais confiável e inovadora do Brasil,
                reconhecida pela excelência no atendimento e qualidade de seus
                serviços.
              </p>
            </Card>

            {/* Valores */}
            <Card className="p-8 border-l-4 border-l-red-600">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-semibold text-gray-900">Valores</h3>
              </div>
              <p className="text-gray-700">
                Integridade, excelência, inovação, responsabilidade social e
                compromisso com a satisfação de nossos clientes e parceiros.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Unidades de Negócio */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-gray-900 text-center">
            Unidades de Negócio
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Operadora */}
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Operadora
                </h3>
              </div>
              <p className="text-gray-700">
                Especializada em pacotes turísticos nacionais e internacionais,
                com roteiros personalizados e experiências exclusivas para
                agentes de viagens.
              </p>
            </Card>

            {/* Consolidadora */}
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="w-6 h-6 text-green-600" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Consolidadora
                </h3>
              </div>
              <p className="text-gray-700">
                Oferece consolidação de passagens aéreas com as melhores tarifas
                e condições para agentes de viagens parceiros.
              </p>
            </Card>

            {/* Casamentos */}
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Casamentos
                </h3>
              </div>
              <p className="text-gray-700">
                Especializada em lua de mel e viagens de casamento, oferecendo
                pacotes românticos e personalizados para casais.
              </p>
            </Card>

            {/* Exclusive */}
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-yellow-600" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Exclusive
                </h3>
              </div>
              <p className="text-gray-700">
                Oferece experiências premium e exclusivas para clientes
                diferenciados, com roteiros únicos e atendimento personalizado.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Destinos Principais */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-gray-900 text-center">
            Destinos Principais
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Peru",
                description:
                  "Paisagens incríveis, cultura rica e gastronomia de tirar o fôlego.",
              },
              {
                name: "Marrocos",
                description:
                  "Um destino exótico e encantador que transporta para uma experiência mágica.",
              },
              {
                name: "Itália",
                description:
                  "Experiência gastronômica, histórica e visual única que enriquece a alma.",
              },
            ].map((destino) => (
              <Card key={destino.name} className="p-8 text-center">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {destino.name}
                </h3>
                <p className="text-gray-600">{destino.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
