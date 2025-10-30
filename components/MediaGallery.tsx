import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Play } from 'lucide-react';

export function MediaGallery() {
  const photos = [
    {
      url: 'https://images.unsplash.com/photo-1718927100674-0f39261e61c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSaW8lMjBkZSUyMEphbmVpcm8lMjBmYXZlbGF8ZW58MXx8fHwxNzYxODQ4NzE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Vista do Complexo do Alemão'
    },
    {
      url: 'https://images.unsplash.com/photo-1761789083654-3b82a1fcf43f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCcmF6aWwlMjBjb21tdW5pdHklMjBwZW9wbGV8ZW58MXx8fHwxNzYxODQ4NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Comunidade e moradores'
    },
    {
      url: 'https://images.unsplash.com/photo-1758612897741-9fcb791f83ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjB3b3JrJTIwaGVscGluZ3xlbnwxfHx8fDE3NjE4NDg3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Trabalho social na comunidade'
    },
    {
      url: 'https://images.unsplash.com/photo-1717931699152-fbab890f5428?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjBCcmF6aWx8ZW58MXx8fHwxNzYxODQ4NzE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Projetos educacionais'
    }
  ];

  const videos = [
    {
      id: 'kJQP7kiw5Fk',
      title: 'Documentário sobre o Complexo do Alemão',
      thumbnail: 'https://img.youtube.com/vi/kJQP7kiw5Fk/maxresdefault.jpg'
    },
    {
      id: 'rOmkPrhpJGw',
      title: 'Vida no Complexo do Alemão',
      thumbnail: 'https://img.youtube.com/vi/rOmkPrhpJGw/maxresdefault.jpg'
    },
    {
      id: 'c5c77Ba6dQo',
      title: 'Projetos Sociais no Alemão',
      thumbnail: 'https://img.youtube.com/vi/c5c77Ba6dQo/maxresdefault.jpg'
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Galeria de Mídia</h2>
          <p className="text-xl text-gray-600">
            Imagens e vídeos que retratam a realidade do Complexo do Alemão
          </p>
        </div>

        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="photos">Fotos</TabsTrigger>
            <TabsTrigger value="videos">Vídeos</TabsTrigger>
          </TabsList>

          <TabsContent value="photos">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {photos.map((photo, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="aspect-video relative overflow-hidden">
                    <ImageWithFallback
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-gray-700">{photo.caption}</p>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="videos">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <a
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative group"
                  >
                    <div className="aspect-video relative overflow-hidden bg-gray-200">
                      <ImageWithFallback
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center group-hover:bg-opacity-50 transition-all">
                        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-8 h-8 text-white ml-1" fill="white" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-gray-700">{video.title}</p>
                    </div>
                  </a>
                </Card>
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 mt-6">
              * Os vídeos abrem no YouTube em uma nova aba
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
