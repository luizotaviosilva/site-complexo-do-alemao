import { Card } from './ui/card';
import { Users, MapPin, TrendingUp, Calendar } from 'lucide-react';

export function InfoSection() {
  const stats = [
    {
      icon: Users,
      label: 'População',
      value: '~70 mil',
      description: 'habitantes na região'
    },
    {
      icon: MapPin,
      label: 'Localização',
      value: 'Zona Norte',
      description: 'Rio de Janeiro - RJ'
    },
    {
      icon: TrendingUp,
      label: 'Favelas',
      value: '13',
      description: 'comunidades no complexo'
    },
    {
      icon: Calendar,
      label: 'Atualizado',
      value: '30/10/2025',
      description: 'última atualização'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Contexto Atual</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            O Complexo do Alemão enfrenta desafios históricos relacionados à segurança pública, 
            acesso a serviços básicos e oportunidades socioeconômicas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <Icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                <div className="text-3xl mb-2">{stat.value}</div>
                <div className="mb-1">{stat.label}</div>
                <p className="text-sm text-gray-500">{stat.description}</p>
              </Card>
            );
          })}
        </div>

        <Card className="p-8">
          <h3 className="mb-6">Principais Desafios</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="mb-3 text-red-600">Problemas Identificados</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Confrontos frequentes entre facções criminosas e forças de segurança</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Interrupção de serviços públicos essenciais durante operações</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Impacto no direito de ir e vir dos moradores</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Dificuldade de acesso à educação e saúde</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Alto índice de desemprego e falta de oportunidades</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-blue-600">Contexto Social</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Comunidade resiliente com forte organização social</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Presença de ONGs e projetos sociais atuantes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Rica produção cultural e artística local</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Lideranças comunitárias engajadas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Potencial turístico com o teleférico e mirantes</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
