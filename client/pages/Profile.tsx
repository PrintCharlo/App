import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, LogOut, Clock, MapPin, Users } from "lucide-react";
import { chefsData } from "@/data/chefs";

interface ReservationData {
  id: number;
  chefId: number;
  chefNombre: string;
  especialidad: string;
  fecha: string;
  hora: string;
  porciones: number;
  notas?: string;
  estado: string;
}

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"reservas" | "perfil">("perfil");
  const [reservations, setReservations] = useState<ReservationData[]>([]);

  useEffect(() => {
    // Load reservations from localStorage
    const saved = localStorage.getItem("reservations");
    if (saved) {
      setReservations(JSON.parse(saved));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("reservations");
    navigate("/");
  };

  const handleGoHome = () => {
    navigate("/home");
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('es-MX', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const upcomingReservations = reservations.filter(r => {
    const reservationDate = new Date(r.fecha);
    return reservationDate >= new Date();
  }).sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime());

  const pastReservations = reservations.filter(r => {
    const reservationDate = new Date(r.fecha);
    return reservationDate < new Date();
  }).sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());

  if (activeTab === "reservas") {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900">Mis Reservas</h1>
              <Button
                onClick={handleGoHome}
                variant="outline"
                className="rounded-lg"
              >
                Atrás
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-200">
            <div className="max-w-4xl mx-auto px-4 flex">
              <button
                onClick={() => setActiveTab("perfil")}
                className="px-4 py-3 font-medium text-gray-600 border-b-2 border-transparent hover:text-gray-900"
              >
                Perfil
              </button>
              <button
                onClick={() => setActiveTab("reservas")}
                className="px-4 py-3 font-medium text-orange-600 border-b-2 border-orange-600"
              >
                Reservas
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Upcoming reservations */}
          {upcomingReservations.length > 0 && (
            <div className="mb-12">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Próximas reservas
              </h2>
              <div className="space-y-4">
                {upcomingReservations.map(reservation => (
                  <div
                    key={reservation.id}
                    className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {reservation.chefNombre}
                        </h3>
                        <p className="text-sm text-orange-600">
                          {reservation.especialidad}
                        </p>
                      </div>
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                        {reservation.estado}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Clock className="w-4 h-4 text-orange-500 flex-shrink-0" />
                        <span className="text-sm">
                          {formatDate(reservation.fecha)} a las {reservation.hora}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <Users className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        <span className="text-sm">
                          {reservation.porciones} {reservation.porciones === 1 ? 'persona' : 'personas'}
                        </span>
                      </div>
                    </div>

                    {reservation.notas && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-1">
                          Notas
                        </p>
                        <p className="text-sm text-gray-700">{reservation.notas}</p>
                      </div>
                    )}

                    <div className="flex gap-2 mt-4">
                      <Button
                        onClick={() => navigate(`/chat/${reservation.chefId}`)}
                        variant="outline"
                        className="flex-1 rounded-lg"
                      >
                        Enviar mensaje
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 rounded-lg text-red-600 hover:text-red-700 hover:border-red-200"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Past reservations */}
          {pastReservations.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Reservas pasadas
              </h2>
              <div className="space-y-3">
                {pastReservations.map(reservation => (
                  <div
                    key={reservation.id}
                    className="bg-gray-50 rounded-xl p-4 border border-gray-200 opacity-75"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-gray-900">
                          {reservation.chefNombre}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {formatDate(reservation.fecha)} a las {reservation.hora}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-lg"
                      >
                        Repetir
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {reservations.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Sin reservas
              </h3>
              <p className="text-gray-600 mb-6">
                Aún no has hecho ninguna reserva
              </p>
              <Button
                onClick={handleGoHome}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-lg"
              >
                Buscar chefs
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Mi Perfil</h1>
            <Button
              onClick={handleGoHome}
              variant="outline"
              className="rounded-lg"
            >
              Atrás
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-gray-200">
          <div className="max-w-4xl mx-auto px-4 flex">
            <button
              onClick={() => setActiveTab("perfil")}
              className="px-4 py-3 font-medium text-orange-600 border-b-2 border-orange-600"
            >
              Perfil
            </button>
            <button
              onClick={() => setActiveTab("reservas")}
              className="px-4 py-3 font-medium text-gray-600 border-b-2 border-transparent hover:text-gray-900"
            >
              Reservas
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile header */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
          <div className="text-center mb-8">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-red-500 mx-auto mb-4 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Visitante</h2>
            <p className="text-gray-600">usuario@example.com</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700 font-medium">Nombre</span>
              <span className="text-gray-600">Visitante</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700 font-medium">Email</span>
              <span className="text-gray-600">visitante@chefhome.com</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700 font-medium">Teléfono</span>
              <span className="text-gray-600">+52 555-1234</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700 font-medium">Ubicación</span>
              <span className="text-gray-600">México</span>
            </div>
          </div>
        </div>

        {/* Settings section */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
          <h3 className="text-lg font-bold text-gray-900 px-6 py-4 border-b border-gray-200">
            Configuración
          </h3>
          <div className="divide-y divide-gray-200">
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
              <span className="text-gray-700 font-medium">Notificaciones</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
              <span className="text-gray-700 font-medium">Privacidad y seguridad</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
              <span className="text-gray-700 font-medium">Métodos de pago</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
              <span className="text-gray-700 font-medium">Centro de ayuda</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
              <span className="text-gray-700 font-medium">Acerca de ChefHome</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Logout button */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full border-2 border-red-500 text-red-600 hover:bg-red-50 rounded-xl py-3 text-lg font-semibold"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Cerrar sesión
        </Button>

        <p className="text-xs text-gray-500 text-center mt-6">
          v1.0.0 • Navegando como visitante
        </p>
      </div>
    </div>
  );
}
