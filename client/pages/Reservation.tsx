import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Calendar, Clock, Users, Check } from "lucide-react";
import { chefsData } from "@/data/chefs";

type ReservationStep = "form" | "confirmation";

export default function Reservation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState<ReservationStep>("form");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [porciones, setPorciones] = useState("2");
  const [notas, setNotas] = useState("");

  const chef = chefsData.find(c => c.id === Number(id));

  if (!chef) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Chef no encontrado</p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fecha && hora && porciones) {
      setStep("confirmation");
    }
  };

  const handleConfirm = () => {
    // Store reservation in localStorage for "Mis Reservas" page
    const reservation = {
      id: Date.now(),
      chefId: chef.id,
      chefNombre: chef.nombre,
      especialidad: chef.especialidad,
      fecha,
      hora,
      porciones: parseInt(porciones),
      notas,
      estado: "Confirmada"
    };

    const reservations = JSON.parse(localStorage.getItem("reservations") || "[]");
    reservations.push(reservation);
    localStorage.setItem("reservations", JSON.stringify(reservations));

    // Navigate to home after 2 seconds
    setTimeout(() => {
      navigate("/home");
    }, 2000);
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  if (step === "confirmation") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            {/* Success icon */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center animate-pulse">
                <Check className="w-10 h-10 text-green-600" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              ¡Reserva confirmada!
            </h2>
            <p className="text-gray-600 mb-8">
              Tu reserva ha sido creada exitosamente. El chef confirmará tu pedido en breve.
            </p>

            {/* Reservation details */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-600 font-semibold mb-1">
                  Chef
                </p>
                <p className="text-lg font-bold text-gray-900">{chef.nombre}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-600 font-semibold mb-1">
                    Fecha
                  </p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(fecha).toLocaleDateString('es-MX', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-600 font-semibold mb-1">
                    Hora
                  </p>
                  <p className="text-sm font-medium text-gray-900">{hora}</p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-600 font-semibold mb-1">
                  Personas
                </p>
                <p className="text-sm font-medium text-gray-900">
                  {porciones} {parseInt(porciones) === 1 ? 'persona' : 'personas'}
                </p>
              </div>

              {notas && (
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-600 font-semibold mb-1">
                    Notas especiales
                  </p>
                  <p className="text-sm text-gray-700">{notas}</p>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4">
                <p className="text-xs uppercase tracking-wide text-gray-600 font-semibold mb-1">
                  Precio estimado
                </p>
                <p className="text-2xl font-bold text-orange-600">
                  ${chef.precio}
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Serás redirigido al inicio en breve...
            </p>

            <Button
              onClick={() => navigate("/home")}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 text-lg font-semibold rounded-xl"
            >
              Volver al inicio
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => navigate(`/chef/${chef.id}`)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold flex-1">Hacer Reserva</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Chef Summary */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8 flex items-center gap-4">
          <img
            src={chef.foto}
            alt={chef.nombre}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3 className="font-bold text-gray-900">{chef.nombre}</h3>
            <p className="text-sm text-gray-600">{chef.especialidad}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-orange-600">${chef.precio}</p>
            <p className="text-xs text-gray-600">por servicio</p>
          </div>
        </div>

        {/* Reservation Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Detalles de la reserva</h2>

          {/* Date field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Fecha
            </label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              min={today}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">Selecciona una fecha futura</p>
          </div>

          {/* Time field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Hora
            </label>
            <input
              type="time"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">Horario disponible: 10:00 - 22:00</p>
          </div>

          {/* Number of people */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Número de personas
            </label>
            <select
              value={porciones}
              onChange={(e) => setPorciones(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'persona' : 'personas'}
                </option>
              ))}
            </select>
          </div>

          {/* Special notes */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Notas especiales (opcional)
            </label>
            <textarea
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Alergias, preferencias dietéticas, requerimientos especiales..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
              rows={3}
            />
          </div>

          {/* Summary */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Precio del servicio</span>
              <span className="font-semibold text-gray-900">${chef.precio}</span>
            </div>
            <div className="flex justify-between mb-3">
              <span className="text-gray-600">Personas</span>
              <span className="font-semibold text-gray-900">{porciones}</span>
            </div>
            <div className="border-t border-gray-300 pt-3 flex justify-between">
              <span className="font-semibold text-gray-900">Total estimado</span>
              <span className="text-2xl font-bold text-orange-600">
                ${chef.precio}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              *El precio final puede variar según los ingredientes especiales
            </p>
          </div>

          {/* Submit button */}
          <Button
            type="submit"
            disabled={!fecha || !hora || !porciones}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 text-lg font-semibold rounded-xl"
          >
            Continuar con la reserva
          </Button>

          <p className="text-xs text-gray-600 text-center">
            Al continuar aceptas los términos de servicio de ChefHome
          </p>
        </form>
      </div>
    </div>
  );
}
