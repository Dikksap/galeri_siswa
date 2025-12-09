import { Heart, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface Memory {
  id: string;
  title: string;
  description: string;
  image_url: string;
}

interface LightboxProps {
  memory: Memory;
  onClose: () => void;
}

function Lightbox({ memory, onClose }: LightboxProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl border border-white/20 transform animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-md border border-white/30 hover:border-white/50"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="aspect-video overflow-hidden bg-black">
          <img
            src={memory.image_url}
            alt={memory.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8 bg-gradient-to-t from-black/60 to-transparent">
          <h2 className="text-3xl font-bold text-white mb-2">{memory.title}</h2>
          <p className="text-gray-200 text-lg">{memory.description}</p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
      `}</style>
    </div>
  );
}

export function Gallery() {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [visibleCards, setVisibleCards] = useState<string[]>([]);

  useEffect(() => {
    fetchImages();
  }, []);

  useEffect(() => {
    memories.forEach((memory, index) => {
      setTimeout(() => {
        setVisibleCards(prev => [...prev, memory.id]);
      }, index * 100);
    });
  }, [memories]);

  const fetchImages = async () => {
    const { data, error } = await supabase
      .from('images')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching images:', error);
    } else if (data) {
      setMemories(data);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://s6.imgcdn.dev/YTOh80.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-rose-400 animate-pulse" fill="currentColor" />
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Galeri Kenang-Kenangan
            </h1>
            <Heart className="w-8 h-8 text-rose-400 animate-pulse" fill="currentColor" />
          </div>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Setiap foto menyimpan cerita - klik gambar untuk melihat selengkapnya
          </p>
        </div>

        {memories.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-300 text-lg">
              Belum ada gambar. Kunjungi <a href="/admin" className="text-blue-400 hover:underline">/admin</a> untuk menambah gambar.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {memories.map((memory) => (
              <div
                key={memory.id}
                className={`transform transition-all duration-500 ${
                  visibleCards.includes(memory.id)
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-75'
                }`}
              >
                <button
                  onClick={() => setSelectedMemory(memory)}
                  className="group relative w-full aspect-square overflow-hidden rounded-xl shadow-lg hover:shadow-rose-500/50 transition-all duration-500 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 focus:ring-offset-black/50 bg-white/10 backdrop-blur-sm border border-white/20"
                >
                  <img
                    src={memory.image_url}
                    alt={memory.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-120"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-end p-4">
                    <h3 className="text-white font-bold text-center w-full text-sm line-clamp-2">
                      {memory.title}
                    </h3>
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedMemory && (
        <Lightbox
          memory={selectedMemory}
          onClose={() => setSelectedMemory(null)}
        />
      )}

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
