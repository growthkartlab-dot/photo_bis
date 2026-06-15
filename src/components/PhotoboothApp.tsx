import { useState, useRef, useEffect, useCallback } from 'react';
import { Camera, X, Download, RotateCcw, Image as ImageIcon, Sparkles, MoveLeft, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PhotoboothAppProps {
  onClose: () => void;
}

type Step = 'menu' | 'capture' | 'edit';
type Layout = 'strip' | 'grid';
type Filter = 'none' | 'grayscale' | 'sepia';

export default function PhotoboothApp({ onClose }: PhotoboothAppProps) {
  const [step, setStep] = useState<Step>('menu');
  const [layout, setLayout] = useState<Layout>('strip');
  const [photos, setPhotos] = useState<string[]>([]);
  const [filter, setFilter] = useState<Filter>('none');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Sticker feature details
  const [stickers, setStickers] = useState<{ id: number, emoji: string, x: number, y: number }[]>([]);

  // Start Camera
  const startCamera = async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1080 }, height: { ideal: 1080 } },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
    } catch (err: any) {
      console.error('Error accessing camera:', err);
      setCameraError('Camera access denied or unavailable. Please allow camera permissions to use the photobooth.');
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

  useEffect(() => {
    if (step === 'capture') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [step]);

  const maxPhotos = layout === 'strip' ? 3 : 4;

  const takePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Calculate crop to make it square
      const size = Math.min(video.videoWidth, video.videoHeight);
      const startX = (video.videoWidth - size) / 2;
      const startY = (video.videoHeight - size) / 2;

      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1); // mirror image
        ctx.drawImage(video, startX, startY, size, size, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        setPhotos(prev => {
          const newPhotos = [...prev, dataUrl];
          if (newPhotos.length >= maxPhotos) {
            setTimeout(() => setStep('edit'), 1000);
          }
          return newPhotos;
        });
      }
    }
  }, [maxPhotos]);

  const startCaptureSequence = () => {
    setPhotos([]);
    let currentPhotoCount = 0;

    const captureNext = () => {
      let count = 3;
      setCountdown(count);
      
      const timer = setInterval(() => {
        count--;
        if (count > 0) {
          setCountdown(count);
        } else {
          clearInterval(timer);
          setCountdown(null);
          takePhoto();
          currentPhotoCount++;
          
          if (currentPhotoCount < maxPhotos) {
            setTimeout(captureNext, 1000);
          }
        }
      }, 1000);
    };

    captureNext();
  };

  const handleDownload = () => {
    if (!photos.length) return;
    
    const exportCanvas = document.createElement('canvas');
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    const photoSize = 400;
    const padding = 20;
    const footer = 100;

    if (layout === 'strip') {
      exportCanvas.width = photoSize + (padding * 2);
      exportCanvas.height = (photoSize * 3) + (padding * 4) + footer;
      
      // Background
      ctx.fillStyle = '#FFFCF9'; // sora-cream
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
      
      // Photos
      photos.forEach((photoData, index) => {
        const img = new Image();
        img.src = photoData;
        
        if (filter !== 'none') {
           ctx.filter = filter === 'grayscale' ? 'grayscale(100%)' : 'sepia(80%)';
        }
        
        ctx.drawImage(
          img, 
          padding, 
          padding + (index * (photoSize + padding)), 
          photoSize, 
          photoSize
        );
        ctx.filter = 'none'; // reset filter
      });

      // Brand Text
      ctx.fillStyle = '#1C1917';
      ctx.font = 'italic 32px "Playfair Display", serif';
      ctx.textAlign = 'center';
      ctx.fillText('Sora De.', exportCanvas.width / 2, exportCanvas.height - 40);

    } else {
      // 2x2 grid
      exportCanvas.width = (photoSize * 2) + (padding * 3);
      exportCanvas.height = (photoSize * 2) + (padding * 3) + footer;

      // Background
      ctx.fillStyle = '#FFFCF9';
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

      photos.forEach((photoData, index) => {
        const img = new Image();
        img.src = photoData;
        const row = Math.floor(index / 2);
        const col = index % 2;

        if (filter !== 'none') {
           ctx.filter = filter === 'grayscale' ? 'grayscale(100%)' : 'sepia(80%)';
        }

        ctx.drawImage(
          img,
          padding + (col * (photoSize + padding)),
          padding + (row * (photoSize + padding)),
          photoSize,
          photoSize
        );
        ctx.filter = 'none';
      });

      // Brand Text
      ctx.fillStyle = '#1C1917';
      ctx.font = 'italic 36px "Playfair Display", serif';
      ctx.textAlign = 'center';
      ctx.fillText('Sora De.', exportCanvas.width / 2, exportCanvas.height - 40);
    }

    // Add stickers
    ctx.font = '64px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    stickers.forEach(sticker => {
      ctx.fillText(sticker.emoji, sticker.x * exportCanvas.width, sticker.y * exportCanvas.height);
    });

    const link = document.createElement('a');
    link.download = `sora-de-${Date.now()}.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  };

  const addSticker = (emoji: string) => {
    setStickers(prev => [
      ...prev, 
      { id: Date.now(), emoji, x: 0.5 + (Math.random() * 0.2 - 0.1), y: 0.5 + (Math.random() * 0.2 - 0.1) }
    ]);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-sora-cream flex flex-col font-sans overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-white border-b border-sora-pink sticky top-0 z-10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-sora-rose text-white p-2 rounded-full">
            <Camera size={20} />
          </div>
          <span className="font-serif text-xl font-semibold tracking-wide text-sora-black">
            Studio<span className="text-sora-rose">.</span>
          </span>
        </div>
        <button 
          onClick={onClose}
          className="p-2 text-gray-500 hover:bg-sora-pink hover:text-sora-rose rounded-full transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center p-6 lg:p-12 relative min-h-0 bg-grid-pattern">
        
        {/* Step: Menu */}
        <AnimatePresence mode="wait">
          {step === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl w-full mx-auto"
            >
              <div className="text-center mb-12 mt-8">
                <h2 className="text-4xl font-serif text-sora-black mb-4">Choose Your Layout</h2>
                <p className="text-gray-600">Select how you want to frame your memories.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Layout Option 1 */}
                <button 
                  onClick={() => { setLayout('strip'); setStep('capture'); }}
                  className="bg-white p-8 rounded-3xl border border-sora-pink shadow-sm hover:shadow-lg hover:border-sora-rose transition-all group flex flex-col items-center"
                >
                  <div className="w-24 h-48 bg-sora-pink rounded-lg p-2 flex flex-col gap-2 mb-6 group-hover:scale-105 transition-transform">
                    <div className="flex-1 bg-white rounded-md"></div>
                    <div className="flex-1 bg-white rounded-md"></div>
                    <div className="flex-1 bg-white rounded-md"></div>
                    <div className="h-6 flex items-center justify-center">
                      <span className="font-serif text-[8px] italic text-sora-black">Sora De.</span>
                    </div>
                  </div>
                  <h3 className="font-medium text-lg text-sora-black">Classic Strip</h3>
                  <p className="text-sm text-gray-500">3 vertical cuts</p>
                </button>

                {/* Layout Option 2 */}
                <button 
                  onClick={() => { setLayout('grid'); setStep('capture'); }}
                  className="bg-white p-8 rounded-3xl border border-sora-pink shadow-sm hover:shadow-lg hover:border-sora-rose transition-all group flex flex-col items-center"
                >
                  <div className="w-32 h-40 bg-sora-pink rounded-lg p-2 flex flex-col gap-2 mb-6 group-hover:scale-105 transition-transform">
                    <div className="flex-1 flex gap-2">
                      <div className="flex-1 bg-white rounded-md"></div>
                      <div className="flex-1 bg-white rounded-md"></div>
                    </div>
                    <div className="flex-1 flex gap-2">
                       <div className="flex-1 bg-white rounded-md"></div>
                       <div className="flex-1 bg-white rounded-md"></div>
                    </div>
                    <div className="h-6 flex items-center justify-center">
                      <span className="font-serif text-[10px] italic text-sora-black">Sora De.</span>
                    </div>
                  </div>
                  <h3 className="font-medium text-lg text-sora-black">4-Cut Grid</h3>
                  <p className="text-sm text-gray-500">2x2 polaroid style</p>
                </button>
              </div>
            </motion.div>
          )}

          {/* Step: Capture */}
          {step === 'capture' && (
            <motion.div 
              key="capture"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-4xl flex flex-col items-center"
            >
              <div className="flex items-center justify-between w-full mb-8">
                <button 
                  onClick={() => setStep('menu')}
                  className="flex items-center gap-2 text-gray-600 hover:text-sora-black"
                >
                  <MoveLeft size={20} /> Back to Layouts
                </button>
                <div className="text-sm font-medium bg-white px-4 py-2 rounded-full border border-sora-pink shadow-sm">
                  Photo {photos.length} / {maxPhotos}
                </div>
              </div>

              <div className="relative w-full max-w-xl aspect-square bg-black rounded-3xl overflow-hidden shadow-2xl ring-4 ring-sora-pink">
                {cameraError ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 text-center p-8">
                    <p className="text-white text-lg">{cameraError}</p>
                  </div>
                ) : (
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    muted 
                    className={`w-full h-full object-cover transform -scale-x-100 ${filter === 'grayscale' ? 'grayscale' : filter === 'sepia' ? 'sepia-[.8]' : ''}`}
                  />
                )}
                
                {countdown !== null && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
                    <motion.span 
                      key={countdown}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.5 }}
                      className="text-white text-9xl font-serif font-bold"
                    >
                      {countdown}
                    </motion.span>
                  </div>
                )}
                
                {/* Temporary canvas for capturing */}
                <canvas ref={canvasRef} className="hidden" />
              </div>

              <div className="mt-12 flex justify-center w-full pb-10">
                {photos.length === 0 && countdown === null ? (
                  <button 
                    onClick={startCaptureSequence}
                    disabled={!!cameraError}
                    className={`w-20 h-20 rounded-full border-4 border-white shadow-xl flex items-center justify-center group relative overflow-hidden transition-all ${
                      cameraError 
                        ? 'bg-gray-400 cursor-not-allowed opacity-50' 
                        : 'bg-sora-rose hover:scale-105 active:scale-95'
                    }`}
                  >
                    {!cameraError && <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>}
                    <Camera className="text-white" size={32} />
                  </button>
                ) : (
                  <div className="h-20 flex items-center">
                    <p className="font-serif italic text-xl text-sora-black">Capturing memories...</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Step: Edit */}
          {step === 'edit' && (
            <motion.div 
              key="edit"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-5xl grid lg:grid-cols-2 gap-12"
            >
              {/* Preview Rendering */}
              <div className="flex justify-center">
                <div 
                  className={`bg-white p-4 pb-12 shadow-2xl relative ${layout === 'strip' ? 'w-64' : 'w-80'}`}
                >
                  <div className={`grid gap-4 ${layout === 'grid' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {photos.map((src, i) => (
                      <div key={i} className="aspect-square bg-gray-100 overflow-hidden relative">
                        <img 
                          src={src} 
                          alt={`Capture ${i}`} 
                          className={`w-full h-full object-cover ${filter === 'grayscale' ? 'grayscale' : filter === 'sepia' ? 'sepia-[.8]' : ''}`} 
                        />
                      </div>
                    ))}
                  </div>
                  
                  {/* Stickers overlay preview layer */}
                  {stickers.map(sticker => (
                    <div 
                      key={sticker.id} 
                      className="absolute text-4xl transform -translate-x-1/2 -translate-y-1/2 pointer-events-none drop-shadow-md z-10"
                      style={{ 
                        left: `${sticker.x * 100}%`, 
                        top: `${sticker.y * 100}%` 
                      }}
                    >
                      {sticker.emoji}
                    </div>
                  ))}

                  <div className="absolute bottom-4 left-0 w-full text-center">
                    <span className="font-serif italic text-lg text-sora-black">Sora De.</span>
                  </div>
                </div>
              </div>

              {/* Editor Controls */}
              <div className="flex flex-col gap-10">
                
                {/* Filters */}
                <div>
                  <h4 className="flex items-center gap-2 text-lg font-medium text-sora-black mb-4">
                    <Sparkles size={18} /> Filters
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    <button 
                      onClick={() => setFilter('none')}
                      className={`px-5 py-2.5 rounded-full border transition-all ${filter === 'none' ? 'bg-sora-black text-white border-sora-black shadow-md' : 'bg-white text-sora-black border-gray-200 hover:border-sora-rose'}`}
                    >
                      Original
                    </button>
                    <button 
                      onClick={() => setFilter('grayscale')}
                      className={`px-5 py-2.5 rounded-full border transition-all ${filter === 'grayscale' ? 'bg-sora-black text-white border-sora-black shadow-md' : 'bg-white text-sora-black border-gray-200 hover:border-sora-rose'}`}
                    >
                      Classic B&W
                    </button>
                    <button 
                      onClick={() => setFilter('sepia')}
                      className={`px-5 py-2.5 rounded-full border transition-all ${filter === 'sepia' ? 'bg-sora-black text-white border-sora-black shadow-md' : 'bg-white text-sora-black border-gray-200 hover:border-sora-rose'}`}
                    >
                      Sora Vintage
                    </button>
                  </div>
                </div>

                {/* Stickers */}
                <div>
                   <h4 className="flex items-center gap-2 text-lg font-medium text-sora-black mb-4">
                    <Smile size={18} /> Add Stickers
                  </h4>
                  <div className="flex flex-wrap gap-4">
                    {['✨', '💖', '💐', '🎂', '🎉', '🦋', '🧸'].map(emoji => (
                      <button 
                        key={emoji}
                        onClick={() => addSticker(emoji)}
                        className="w-12 h-12 bg-white rounded-full border border-sora-pink shadow-sm flex items-center justify-center text-2xl hover:scale-110 transition-transform active:scale-95"
                      >
                        {emoji}
                      </button>
                    ))}
                    {stickers.length > 0 && (
                      <button 
                        onClick={() => setStickers([])}
                        className="text-xs text-gray-500 hover:text-sora-rose underline ml-2"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-auto flex flex-col sm:flex-row gap-4 pt-10 border-t border-sora-pink">
                  <button 
                    onClick={() => {
                        setPhotos([]);
                        setStickers([]);
                        setStep('capture');
                    }}
                    className="flex-1 py-4 border border-sora-black text-sora-black rounded-full font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={18} /> Retake Photos
                  </button>
                  <button 
                    onClick={handleDownload}
                    className="flex-1 py-4 bg-sora-rose text-white rounded-full font-medium hover:bg-rose-400 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-sora-rose/20"
                  >
                    <Download size={18} /> Save to Device
                  </button>
                </div>
                
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
