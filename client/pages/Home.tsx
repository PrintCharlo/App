import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChefHat, MapPin, Star } from "lucide-react";
import { chefsData, Chef } from "@/data/chefs";
import { cn } from "@/lib/utils";

const categories = [
  "Todas",
  "Mexicana",
  "Oaxaqueña",
  "Mariscos",
  "Postres",
  "Saludable",
  "Carnes"
];

export default function Home() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChefs = chefsData.filter(chef => {
    const matchesCategory = selectedCategory === "Todas" || chef.categoria === selectedCategory;
    const matchesSearch = 
      chef.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chef.especialidad.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chef.ubicacion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleChefClick = (chefId: number) => {
    navigate(`/chef/${chefId}`);
  };

  const handleProfile = () => {
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                ChefHome
              </h1>
            </div>
            <Button
              onClick={handleProfile}
              variant="outline"
              className="rounded-lg"
            >
              Mi Perfil
            </Button>
          </div>

          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Busca chefs, especialidades o ubicaciones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <svg
              className="absolute right-3 top-3.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Category filters */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
            Categorías
          </h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  selectedCategory === category
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg"
                    : "bg-white border border-gray-300 text-gray-700 hover:border-orange-300 hover:text-orange-600"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            {filteredChefs.length} chef{filteredChefs.length !== 1 ? 's' : ''} encontrado{filteredChefs.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Chefs grid */}
        {filteredChefs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChefs.map((chef) => (
              <div
                key={chef.id}
                onClick={() => handleChefClick(chef.id)}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
              >
                {/* Chef image */}
                <div className="relative h-48 overflow-hidden bg-gray-200">
                  <img
                    src={chef.foto}
                    alt={chef.nombre}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-white rounded-lg px-3 py-1 flex items-center gap-1 shadow-md">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-sm">{chef.rating}</span>
                  </div>
                </div>

                {/* Chef info */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {chef.nombre}
                  </h3>
                  <p className="text-sm text-orange-600 font-medium mb-3">
                    {chef.especialidad}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 flex-shrink-0 text-red-500" />
                      <span className="text-sm">{chef.ubicacion}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-gray-600">
                        {chef.resenas} reseñas
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Precio por servicio</p>
                      <p className="text-lg font-bold text-gray-900">
                        ${chef.precio}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                    >
                      Ver
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No encontramos chefs que coincidan con tu búsqueda
            </p>
            <Button
              onClick={() => {
                setSelectedCategory("Todas");
                setSearchQuery("");
              }}
              variant="outline"
              className="mt-4"
            >
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>

      {/* Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-around">
          <button className="flex flex-col items-center gap-1 text-orange-600">
            <ChefHat className="w-6 h-6" />
            <span className="text-xs font-medium">Inicio</span>
          </button>
          <button
            onClick={() => navigate("/reservations")}
            className="flex flex-col items-center gap-1 text-gray-600 hover:text-orange-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h18M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs font-medium">Reservas</span>
          </button>
          <button
            onClick={handleProfile}
            className="flex flex-col items-center gap-1 text-gray-600 hover:text-orange-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span className="text-xs font-medium">Perfil</span>
          </button>
        </div>
      </div>

      {/* Padding for bottom nav */}
      <div className="h-20" />
    </div>
  );
}
