import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  GraduationCap, 
  Briefcase, 
  Heart, 
  Shield, 
  Building2, 
  Users,
  Lightbulb,
  Scale
} from 'lucide-react';

export function Solutions() {
  const solutions = [
    {
      icon: GraduationCap,
      title: 'Educação de Qualidade',
      description: 'Investimento em escolas, professores capacitados e programas educacionais complementares',
      priority: 'Alta',
      actions: [
        'Construção e reforma de escolas públicas',
        'Programas de reforço escolar e preparatório',
        'Bolsas de estudo para ensino superior',
        'Educação profissionalizante'
      ]
    },
    {
      icon: Briefcase,
      title: 'Geração de Emprego e Renda',
      description: 'Criação de oportunidades de trabalho digno e capacitação profissional',
      priority: 'Alta',
      actions: [
        'Cursos profissionalizantes gratuitos',
        'Incentivo ao empreendedorismo local',
        'Parcerias com empresas para contratação',
        'Cooperativas e economia solidária'
      ]
    },
    {
      icon: Heart,
      title: 'Saúde e Bem-estar',
      description: 'Acesso universal a serviços de saúde física e mental de qualidade',
      priority: 'Alta',
      actions: [
        'Unidades de saúde bem equipadas',
        'Programas de saúde mental',
        'Atendimento médico especializado',
        'Prevenção e campanhas de saúde'
      ]
    },
    {
      icon: Shield,
      title: 'Segurança Comunitária',
      description: 'Policiamento comunitário e integração entre segurança e comunidade',
      priority: 'Alta',
      actions: [
        'Policiamento de proximidade',
        'Mediação de conflitos',
        'Redução de danos',
        'Programas de prevenção à violência'
      ]
    },
    {
      icon: Building2,
      title: 'Infraestrutura Urbana',
      description: 'Melhorias estruturais e urbanização das comunidades',
      priority: 'Média',
      actions: [
        'Saneamento básico universal',
        'Iluminação pública adequada',
        'Pavimentação de vias',
        'Coleta de lixo regular'
      ]
    },
    {
      icon: Users,
      title: 'Fortalecimento Comunitário',
      description: 'Apoio às organizações locais e participação cidadã',
      priority: 'Média',
      actions: [
        'Apoio a lideranças comunitárias',
        'Associações de moradores',
        'Conselhos participativos',
        'Projetos culturais e esportivos'
      ]
    },
    {
      icon: Lightbulb,
      title: 'Cultura e Lazer',
      description: 'Valorização da cultura local e espaços de convivência',
      priority: 'Média',
      actions: [
        'Centros culturais e bibliotecas',
        'Quadras esportivas e áreas de lazer',
        'Festivais e eventos comunitários',
        'Incentivo a artistas locais'
      ]
    },
    {
      icon: Scale,
      title: 'Direitos Humanos',
      description: 'Garantia de direitos fundamentais e acesso à justiça',
      priority: 'Alta',
      actions: [
        'Assistência jurídica gratuita',
        'Defensoria pública presente',
        'Combate à discriminação',
        'Proteção de crianças e adolescentes'
      ]
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Alta':
        return 'destructive';
      case 'Média':
        return 'default';
      default:
        return 'secondary';
    }
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Caminhos para Solução</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Propostas integradas e de longo prazo para transformar a realidade do Complexo do Alemão
          </p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded">
          <h3 className="mb-2 text-blue-900">Abordagem Integrada</h3>
          <p className="text-blue-800">
            A solução dos problemas no Complexo do Alemão requer uma abordagem multidisciplinar, 
            com ações coordenadas entre governo, sociedade civil e comunidade. É essencial que 
            as intervenções sejam contínuas e construídas junto com os moradores, respeitando 
            seus direitos e valorizando seus saberes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg">{solution.title}</h3>
                      <Badge variant={getPriorityColor(solution.priority)}>
                        {solution.priority}
                      </Badge>
                    </div>
                    <p className="text-gray-600 text-sm">{solution.description}</p>
                  </div>
                </div>
                <div className="ml-16">
                  <p className="mb-2 text-sm">Ações propostas:</p>
                  <ul className="space-y-1">
                    {solution.actions.map((action, actionIndex) => (
                      <li key={actionIndex} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-blue-500 mt-1">✓</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8 p-8 bg-gradient-to-r from-blue-50 to-purple-50">
          <h3 className="mb-4">Como Contribuir?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="mb-2 text-blue-600">Doe</h4>
              <p className="text-sm text-gray-700">
                Apoie ONGs e projetos sociais que atuam diretamente no Complexo do Alemão
              </p>
            </div>
            <div>
              <h4 className="mb-2 text-purple-600">Voluntarie-se</h4>
              <p className="text-sm text-gray-700">
                Ofereça seu tempo e conhecimento em projetos educacionais, culturais e sociais
              </p>
            </div>
            <div>
              <h4 className="mb-2 text-green-600">Divulgue</h4>
              <p className="text-sm text-gray-700">
                Compartilhe informações e combata o preconceito, ajudando a mudar narrativas
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
