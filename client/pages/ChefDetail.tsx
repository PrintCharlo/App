import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChefHat, MapPin, Star, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { chefsData } from "@/data/chefs";

export default function ChefDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const chef = chefsData.find(c => c.id === Number(id));

  if (!chef) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">Chef no encontrado</p>
          <Button onClick={() => navigate("/home")}>Volver al inicio</Button>
        </div>
      </div>
    );
  }

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % chef.fotos.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + chef.fotos.length) % chef.fotos.length);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => navigate("/home")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold flex-1">Detalles del Chef</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Photo Carousel */}
        <div className="mb-8">
          <div className="relative h-96 bg-gray-300 rounded-2xl overflow-hidden group">
            <img
              src={chef.fotos[currentPhotoIndex]}
              alt={`${chef.nombre} - Foto ${currentPhotoIndex + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Navigation buttons */}
            {chef.fotos.length > 1 && (
              <>
                <button
                  onClick={prevPhoto}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextPhoto}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Photo counter */}
            <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-2 rounded-lg text-sm font-medium">
              {currentPhotoIndex + 1} / {chef.fotos.length}
            </div>

            {/* Photo indicators */}
            {chef.fotos.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {chef.fotos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPhotoIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentPhotoIndex ? "bg-white w-6" : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Chef Info Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          {/* Header with name and rating */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{chef.nombre}</h2>
              <p className="text-orange-600 font-semibold text-lg mb-3">
                {chef.especialidad}
              </p>
            </div>
            <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-lg">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <div>
                <p className="font-bold text-gray-900">{chef.rating}</p>
                <p className="text-xs text-gray-600">{chef.resenas} reseñas</p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 mb-6 text-gray-700">
            <MapPin className="w-5 h-5 text-red-500 flex-shrink-0" />
            <span className="text-lg">{chef.ubicacion}</span>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Descripción
            </h3>
            <p className="text-gray-700 leading-relaxed">{chef.descripcion}</p>
          </div>

          {/* Price */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-sm text-gray-600">Precio por servicio</span>
              <p className="text-4xl font-bold text-gray-900">${chef.precio}</p>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button
                onClick={() => navigate(`/reservation/${chef.id}`)}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 text-lg font-semibold rounded-xl"
              >
                Reservar
              </Button>
              <Button
                onClick={() => navigate(`/chat/${chef.id}`)}
                variant="outline"
                className="border-2 border-gray-300 text-gray-900 py-3 text-lg font-semibold rounded-xl hover:bg-gray-50"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Enviar mensaje
              </Button>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Sobre este servicio</h3>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mt-0.5">
                <span className="text-orange-600 text-xs font-bold">✓</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">Experiencia verificada</p>
                <p className="text-sm text-gray-600">Chef profesional con años de experiencia</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mt-0.5">
                <span className="text-orange-600 text-xs font-bold">✓</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">Ingredientes frescos</p>
                <p className="text-sm text-gray-600">Utilizamos ingredientes de calidad premium</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mt-0.5">
                <span className="text-orange-600 text-xs font-bold">✓</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">Servicio a domicilio</p>
                <p className="text-sm text-gray-600">Nos trasladamos a tu ubicación</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
