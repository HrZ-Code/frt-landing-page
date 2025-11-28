import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  FileText,
  Users,
  Briefcase,
  Shield,
  Laptop,
} from "lucide-react";

interface Manual {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  sections: {
    title: string;
    content: string;
  }[];
}

const manuals: Manual[] = [
  {
    id: "onboarding",
    title: "Guia de Onboarding",
    icon: <Users className="w-6 h-6" />,
    description:
      "Bem-vindo à FRT Operadora! Este guia ajudará você a começar sua jornada conosco.",
    sections: [
      {
        title: "Primeiros Passos",
        content:
          "Ao ingressar na FRT Operadora, você receberá uma orientação inicial sobre a empresa, seus valores e estrutura organizacional. Nosso time de recursos humanos estará disponível para responder suas dúvidas e facilitar sua integração.",
      },
      {
        title: "Documentação Necessária",
        content:
          "Certifique-se de completar toda a documentação necessária nos primeiros dias. Isso inclui contrato de trabalho, formulários de dados pessoais e assinatura de termos de confidencialidade.",
      },
      {
        title: "Conhecendo Seus Colegas",
        content:
          "Participe das atividades de integração e conheça seus colegas de trabalho. A FRT valoriza um ambiente colaborativo e amigável.",
      },
    ],
  },
  {
    id: "politicas",
    title: "Políticas e Procedimentos",
    icon: <Shield className="w-6 h-6" />,
    description:
      "Conheça as políticas internas e procedimentos operacionais da FRT.",
    sections: [
      {
        title: "Código de Conduta",
        content:
          "Todos os colaboradores devem seguir nosso código de conduta, que enfatiza integridade, respeito e profissionalismo. Qualquer violação deve ser reportada imediatamente ao departamento de recursos humanos.",
      },
      {
        title: "Confidencialidade",
        content:
          "Informações sobre clientes, parceiros e operações internas são confidenciais. Nunca compartilhe dados sensíveis sem autorização apropriada.",
      },
      {
        title: "Segurança no Trabalho",
        content:
          "A segurança é nossa prioridade. Siga todos os protocolos de segurança, use equipamentos de proteção quando necessário e reporte qualquer incidente imediatamente.",
      },
    ],
  },
  {
    id: "sistemas",
    title: "Sistemas e Ferramentas",
    icon: <Laptop className="w-6 h-6" />,
    description:
      "Guia de uso dos sistemas e ferramentas utilizados pela FRT.",
    sections: [
      {
        title: "Portal de Vendas",
        content:
          "O portal de vendas é a plataforma principal para gerenciar pacotes turísticos. Você receberá credenciais de acesso e treinamento específico sobre como utilizar todas as funcionalidades.",
      },
      {
        title: "Sistema de CRM",
        content:
          "Utilizamos um sistema de CRM para gerenciar relacionamentos com clientes. Mantenha todas as informações atualizadas e siga os protocolos de registro de interações.",
      },
      {
        title: "Comunicação Interna",
        content:
          "Utilizamos email corporativo e plataformas de comunicação interna. Verifique regularmente suas mensagens e responda prontamente.",
      },
    ],
  },
  {
    id: "vendas",
    title: "Procedimentos de Vendas",
    icon: <Briefcase className="w-6 h-6" />,
    description: "Guia completo sobre procedimentos e processos de vendas.",
    sections: [
      {
        title: "Processo de Venda",
        content:
          "Siga o processo padrão de venda: prospecção, apresentação, negociação e fechamento. Mantenha registros detalhados de cada etapa no sistema de CRM.",
      },
      {
        title: "Comissões e Incentivos",
        content:
          "Entenda a estrutura de comissões e programas de incentivos. Consulte o departamento de vendas para detalhes específicos sobre sua categoria de produto.",
      },
      {
        title: "Atendimento ao Cliente",
        content:
          "Sempre coloque o cliente em primeiro lugar. Responda prontamente, resolva problemas rapidamente e mantenha um nível alto de profissionalismo.",
      },
    ],
  },
  {
    id: "recursos-humanos",
    title: "Recursos Humanos",
    icon: <Users className="w-6 h-6" />,
    description: "Informações sobre benefícios, folha de pagamento e políticas.",
    sections: [
      {
        title: "Benefícios",
        content:
          "A FRT oferece um pacote abrangente de benefícios incluindo saúde, dental, vida e plano de aposentadoria. Consulte o departamento de RH para detalhes completos.",
      },
      {
        title: "Folha de Pagamento",
        content:
          "Os salários são pagos mensalmente. Você receberá um contracheque detalhado mostrando todos os descontos e adições. Contate RH para dúvidas sobre seu pagamento.",
      },
      {
        title: "Desenvolvimento Profissional",
        content:
          "A FRT investe no desenvolvimento de seus colaboradores. Procure por oportunidades de treinamento, certificações e programas de mentoria.",
      },
    ],
  },
  {
    id: "faq",
    title: "Perguntas Frequentes",
    icon: <FileText className="w-6 h-6" />,
    description: "Respostas para as perguntas mais comuns de novos funcionários.",
    sections: [
      {
        title: "Dúvidas Gerais",
        content:
          "Se você tiver dúvidas sobre horários de trabalho, políticas de férias, ou qualquer outra questão geral, consulte o departamento de recursos humanos. Eles estão aqui para ajudar.",
      },
      {
        title: "Problemas Técnicos",
        content:
          "Para problemas com sistemas ou ferramentas, contate o departamento de TI. Eles fornecerão suporte técnico e resolverão problemas rapidamente.",
      },
      {
        title: "Feedback e Sugestões",
        content:
          "Valorizamos seu feedback. Se você tiver sugestões para melhorias, entre em contato com seu gerente ou com o departamento de RH.",
      },
    ],
  },
];

export default function Manuais() {
  const [expandedManual, setExpandedManual] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Manuais para Novos Funcionários
          </h1>
          <p className="text-lg text-blue-100">
            Tudo que você precisa saber para começar sua jornada na FRT
            Operadora.
          </p>
        </div>
      </section>

      {/* Manuais Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-6">
            {manuals.map((manual) => (
              <Card
                key={manual.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Manual Header */}
                <button
                  onClick={() =>
                    setExpandedManual(
                      expandedManual === manual.id ? null : manual.id
                    )
                  }
                  className="w-full p-6 flex items-start justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start gap-4 text-left">
                    <div className="text-blue-600 mt-1">{manual.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {manual.title}
                      </h3>
                      <p className="text-gray-600 mt-1">
                        {manual.description}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ${
                      expandedManual === manual.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Manual Content */}
                {expandedManual === manual.id && (
                  <div className="border-t border-gray-200 bg-gray-50">
                    <div className="p-6 space-y-4">
                      {manual.sections.map((section, index) => (
                        <div key={index} className="bg-white rounded-lg">
                          <button
                            onClick={() =>
                              setExpandedSection(
                                expandedSection === `${manual.id}-${index}`
                                  ? null
                                  : `${manual.id}-${index}`
                              )
                            }
                            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                          >
                            <h4 className="font-semibold text-gray-900">
                              {section.title}
                            </h4>
                            <ChevronDown
                              className={`w-4 h-4 text-gray-500 transition-transform ${
                                expandedSection === `${manual.id}-${index}`
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          </button>

                          {expandedSection === `${manual.id}-${index}` && (
                            <div className="px-4 pb-4 border-t border-gray-200">
                              <p className="text-gray-700 mt-4 leading-relaxed">
                                {section.content}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Download Section */}
          <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Precisa de mais informações?
            </h3>
            <p className="text-gray-700 mb-6">
              Faça download dos manuais completos em PDF ou entre em contato com
              o departamento de Recursos Humanos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <FileText className="mr-2 w-4 h-4" />
                Download PDF
              </Button>
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                Contatar RH
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
