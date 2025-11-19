import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChefHat } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const handleEnter = () => {
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header with logo */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl">
              <ChefHat className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              ChefHome
            </h1>
          </div>
          <p className="text-gray-600 text-sm mt-2">Cocina profesional en tu hogar</p>
        </div>

        {/* Welcome section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Bienvenido a ChefHome
          </h2>
          <p className="text-gray-600 mb-4">
            Conecta con los mejores chefs profesionales de tu ciudad. Disfruta de servicios culinarios de calidad en la comodidad de tu hogar.
          </p>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center mt-1">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Chefs especializados</p>
                <p className="text-sm text-gray-600">Los mejores profesionales culinarios</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center mt-1">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Reservas sencillas</p>
                <p className="text-sm text-gray-600">Completa tu reserva en minutos</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center mt-1">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Chat directo</p>
                <p className="text-sm text-gray-600">Comunícate directamente con tu chef</p>
              </div>
            </div>
          </div>
        </div>

        {/* Enter button */}
        <Button
          onClick={handleEnter}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 text-lg font-semibold rounded-xl transition-all"
        >
          Entrar
        </Button>

        {/* Footer text */}
        <p className="text-center text-xs text-gray-500 mt-6">
          Estás navegando como visitante. No se requiere autenticación.
        </p>
      </div>
    </div>
  );
}
