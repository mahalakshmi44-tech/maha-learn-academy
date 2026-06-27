import React from 'react';
import { campusPhotos } from '../data';
import { CampusPhoto } from '../types';
import { X, ZoomIn, Eye, Sparkles } from 'lucide-react';

export default function CampusLife() {
  const [activePhoto, setActivePhoto] = React.useState<CampusPhoto | null>(null);

  return (
    <section id="campus-life" className="py-20 px-4 bg-slate-50 scroll-mt-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-secondary font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full bg-secondary/10">
            Academy Vibe
          </span>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Vibrant Campus Life
          </h3>
          <p className="text-base text-slate-500">
            Take a glimpse into our modern collaborative facilities and student achievement milestones.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {campusPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg border border-slate-100 hover:border-slate-300 transition-all duration-300 bg-white"
            >
              {/* Photo */}
              <div className="aspect-square sm:aspect-video lg:aspect-square overflow-hidden relative">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={photo.image}
                  alt={photo.alt}
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/95 text-slate-800 p-3 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </div>

              {/* Caption details below image */}
              <div className="p-4 bg-white">
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider block">
                  Campus Asset
                </span>
                <h5 className="font-bold text-slate-800 text-sm mt-1 line-clamp-1">{photo.alt}</h5>
                <p className="text-xs text-slate-400 mt-1 line-clamp-1">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Immersive Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"
            onClick={() => setActivePhoto(null)}
          />

          <div className="relative bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-white/10 animate-in zoom-in-95 duration-200">
            {/* Topbar close button */}
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 p-1.5 bg-slate-900/80 text-white rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Immersive Photo */}
            <div className="aspect-video relative bg-slate-900 flex items-center justify-center">
              <img
                className="w-full h-full object-cover"
                src={activePhoto.image}
                alt={activePhoto.alt}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Lightbox Meta Area */}
            <div className="p-6 bg-white space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-extrabold uppercase rounded">
                  Facility Feature
                </span>
                <Sparkles className="w-4 h-4 text-purple-500" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-xl tracking-tight">
                {activePhoto.alt}
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
