import { AlertCircle } from 'lucide-react';
import { Badge } from './ui/badge';

export function Hero() {
  return (
    <div className="relative h-[600px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1718927100674-0f39261e61c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSaW8lMjBkZSUyMEphbmVpcm8lMjBmYXZlbGF8ZW58MXx8fHwxNzYxODQ4NzE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      />
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Badge variant="destructive" className="mb-4 gap-2">
            <AlertCircle className="w-4 h-4" />
            Situação Crítica
          </Badge>
          <h1 className="mb-6">
            Complexo do Alemão: <br />Entenda a Situação
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Informações atualizadas sobre os acontecimentos no Complexo do Alemão, 
            Rio de Janeiro, e caminhos para a transformação social.
          </p>
        </div>
      </div>
    </div>
  );
}
