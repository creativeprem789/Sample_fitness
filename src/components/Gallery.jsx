import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const GALLERY_IMAGES = [
  { src: '/gallery-1.png', alt: 'Weight Room & Dumbbells' },
  { src: '/gallery-2.png', alt: 'Cardio Zone' },
  { src: '/gallery-3.png', alt: 'Powerlifting Platform' },
  { src: '/gallery-4.png', alt: 'Cable & Pull-up Area' },
  { src: '/gallery-5.png', alt: 'Boxing Area' },
  { src: '/gallery-6.png', alt: 'Locker Room' },
  { src: '/gallery-7.png', alt: 'Free Weights Section' },
  { src: '/gallery-8.png', alt: 'Stretching & Yoga Zone' },
];

function LightboxModal({ images, activeIndex, onClose, onPrev, onNext }) {
  if (activeIndex === null) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-zinc-400 hover:text-white transition-colors"
        >
          <X size={28} />
        </button>

        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            className="w-full h-auto max-h-[75vh] object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-white font-semibold text-center">{images[activeIndex].alt}</p>
            <p className="text-zinc-400 text-sm text-center">{activeIndex + 1} / {images.length}</p>
          </div>
        </div>

        {/* Prev / Next */}
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-zinc-900/90 border border-zinc-700 flex items-center justify-center text-white hover:text-orange-400 hover:border-orange-500 transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-zinc-900/90 border border-zinc-700 flex items-center justify-center text-white hover:text-orange-400 hover:border-orange-500 transition-all"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const openModal = (i) => setActiveIndex(i);
  const closeModal = () => setActiveIndex(null);
  const prevImage = () =>
    setActiveIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  const nextImage = () =>
    setActiveIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));

  return (
    <section id="gallery" className="py-24 relative">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-400 font-bold uppercase tracking-widest text-sm mb-3">Our Facility</p>
          <h2 className="section-title text-white">
            Inside <span className="text-gradient">Asia Fitness</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
            State-of-the-art equipment, premium facilities, and a high-energy environment built for results.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${
                i === 0 || i === 4 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
              }`}
              onClick={() => openModal(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                  <div className="w-12 h-12 rounded-full bg-orange-500/90 flex items-center justify-center">
                    <ZoomIn size={22} className="text-white" />
                  </div>
                </div>
              </div>
              {/* Caption on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-semibold">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <LightboxModal
        images={GALLERY_IMAGES}
        activeIndex={activeIndex}
        onClose={closeModal}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </section>
  );
}
