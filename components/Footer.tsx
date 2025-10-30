import { Heart, AlertCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="mb-4">Sobre Este Site</h3>
            <p className="text-gray-400 text-sm">
              Este site foi criado para informar e conscientizar sobre a situação no Complexo do Alemão, 
              promovendo o diálogo e apontando caminhos para soluções sustentáveis.
            </p>
          </div>
          <div>
            <h3 className="mb-4">Recursos Úteis</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="https://www.gov.br/mdh/pt-br" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Ministério dos Direitos Humanos
                </a>
              </li>
              <li>
                <a href="https://www.defensoria.rj.def.br/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Defensoria Pública do RJ
                </a>
              </li>
              <li>
                <a href="https://www.rioeduca.net/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Secretaria de Educação - RJ
                </a>
              </li>
              <li>
                <a href="https://www.observatoriodefavelas.org.br/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Observatório de Favelas
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4">Emergências</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>SAMU: 192</li>
              <li>Polícia: 190</li>
              <li>Bombeiros: 193</li>
              <li>Disque Denúncia: 2253-1177</li>
              <li>Defensoria Pública: 129</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="bg-yellow-900 border-l-4 border-yellow-500 p-4 rounded mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-100">
                <p className="mb-1">
                  <strong>Nota Importante:</strong> Este é um site informativo e educacional. 
                  As informações apresentadas são baseadas em fontes públicas e têm o objetivo de 
                  promover a conscientização sobre questões sociais.
                </p>
                <p>
                  Para informações oficiais, consulte sempre fontes governamentais e organizações 
                  reconhecidas.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-400 text-sm">
            <p className="flex items-center justify-center gap-2">
              Feito com <Heart className="w-4 h-4 text-red-500" fill="currentColor" /> 
              para informar e transformar
            </p>
            <p className="mt-2">
              © 2025 - Informações públicas sobre o Complexo do Alemão
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
