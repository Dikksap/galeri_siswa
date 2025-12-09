import { useState, useEffect } from 'react';
import { Trash2, Plus, Heart } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Image {
  id: string;
  title: string;
  description: string;
  image_url: string;
  created_at: string;
}

interface Comment {
  id: string;
  name: string;
  comment: string;
  created_at: string;
}

export function AdminPanel() {
  const [images, setImages] = useState<Image[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [activeTab, setActiveTab] = useState<'images' | 'comments'>('images');
  const [loading, setLoading] = useState(false);

  const [newImage, setNewImage] = useState({
    title: '',
    description: '',
    image_url: ''
  });

  useEffect(() => {
    fetchImages();
    fetchComments();
  }, []);

  const fetchImages = async () => {
    const { data, error } = await supabase
      .from('images')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching images:', error);
    } else if (data) {
      setImages(data);
    }
  };

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching comments:', error);
    } else if (data) {
      setComments(data);
    }
  };

  const handleAddImage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newImage.title.trim() || !newImage.description.trim() || !newImage.image_url.trim()) {
      alert('Semua field harus diisi');
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from('images')
      .insert([newImage]);

    if (error) {
      alert('Gagal menambah gambar: ' + error.message);
      console.error('Error:', error);
    } else {
      setNewImage({ title: '', description: '', image_url: '' });
      fetchImages();
    }

    setLoading(false);
  };

  const handleDeleteImage = async (id: string) => {
    if (!confirm('Yakin ingin menghapus gambar ini?')) return;

    const { error } = await supabase
      .from('images')
      .delete()
      .eq('id', id);

    if (error) {
      alert('Gagal menghapus gambar: ' + error.message);
    } else {
      fetchImages();
    }
  };

  const handleDeleteComment = async (id: string) => {
    if (!confirm('Yakin ingin menghapus komentar ini?')) return;

    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id);

    if (error) {
      alert('Gagal menghapus komentar: ' + error.message);
    } else {
      fetchComments();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-rose-400" fill="currentColor" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Admin Panel
            </h1>
            <Heart className="w-8 h-8 text-rose-400" fill="currentColor" />
          </div>
          <p className="text-gray-400">Kelola gambar dan komentar galeri</p>
        </div>

        <div className="flex gap-4 mb-8 border-b border-gray-700">
          <button
            onClick={() => setActiveTab('images')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'images'
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            Kelola Gambar ({images.length})
          </button>
          <button
            onClick={() => setActiveTab('comments')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'comments'
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            Kelola Komentar ({comments.length})
          </button>
        </div>

        {activeTab === 'images' && (
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Plus className="w-6 h-6 text-blue-400" />
                Tambah Gambar Baru
              </h2>

              <form onSubmit={handleAddImage} className="space-y-4">
                <div>
                  <label className="block text-white font-semibold mb-2">
                    Judul Gambar
                  </label>
                  <input
                    type="text"
                    value={newImage.title}
                    onChange={(e) =>
                      setNewImage({ ...newImage, title: e.target.value })
                    }
                    placeholder="Masukkan judul gambar"
                    className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    Deskripsi
                  </label>
                  <textarea
                    value={newImage.description}
                    onChange={(e) =>
                      setNewImage({ ...newImage, description: e.target.value })
                    }
                    placeholder="Masukkan deskripsi gambar"
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    URL Gambar
                  </label>
                  <input
                    type="url"
                    value={newImage.image_url}
                    onChange={(e) =>
                      setNewImage({ ...newImage, image_url: e.target.value })
                    }
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    disabled={loading}
                  />
                </div>

                {newImage.image_url && (
                  <div className="mt-4">
                    <p className="text-white font-semibold mb-2">Preview:</p>
                    <img
                      src={newImage.image_url}
                      alt="preview"
                      className="max-w-xs h-auto rounded-lg shadow-lg"
                      onError={() => {
                        alert('URL gambar tidak valid');
                      }}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  {loading ? 'Menambah...' : 'Tambah Gambar'}
                </button>
              </form>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">
                Daftar Gambar ({images.length})
              </h2>

              {images.length === 0 ? (
                <p className="text-gray-400 text-center py-8">Tidak ada gambar</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {images.map((image) => (
                    <div
                      key={image.id}
                      className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:bg-white/10 transition-all"
                    >
                      <img
                        src={image.image_url}
                        alt={image.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="text-white font-bold text-lg mb-1">
                          {image.title}
                        </h3>
                        <p className="text-gray-300 text-sm mb-3">
                          {image.description}
                        </p>
                        <p className="text-gray-500 text-xs mb-4">
                          {new Date(image.created_at).toLocaleDateString('id-ID')}
                        </p>
                        <button
                          onClick={() => handleDeleteImage(image.id)}
                          className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-300 font-semibold py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'comments' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6">
              Daftar Komentar ({comments.length})
            </h2>

            {comments.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Tidak ada komentar</p>
            ) : (
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-white font-bold">{comment.name}</h4>
                        <p className="text-gray-400 text-sm">
                          {new Date(comment.created_at).toLocaleString('id-ID')}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="bg-red-500/20 hover:bg-red-500/30 text-red-300 p-2 rounded-lg transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-gray-200">{comment.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
