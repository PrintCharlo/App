export interface Chef {
  id: number;
  nombre: string;
  especialidad: string;
  foto: string;
  ubicacion: string;
  precio: number;
  rating: number;
  resenas: number;
  descripcion: string;
  fotos: string[];
  categoria: string;
}

export interface Reservation {
  id: number;
  chefId: number;
  chefNombre: string;
  fecha: string;
  hora: string;
  porciones: number;
  estado: string;
}

export const chefsData: Chef[] = [
  {
    id: 1,
    nombre: "María López",
    especialidad: "Tacos tradicionales",
    foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    ubicacion: "Guadalajara",
    precio: 120,
    rating: 4.8,
    resenas: 47,
    descripcion: "Experta en tacos auténticos mexicanos con recetas familiares de generaciones. Utilizo ingredientes frescos y de calidad premium.",
    fotos: [
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop"
    ],
    categoria: "Mexicana"
  },
  {
    id: 2,
    nombre: "Juan Pérez",
    especialidad: "Comida oaxaqueña",
    foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    ubicacion: "CDMX",
    precio: 150,
    rating: 4.9,
    resenas: 52,
    descripcion: "Especialista en mole y platillos oaxaqueños auténticos. Más de 15 años de experiencia en la cocina tradicional.",
    fotos: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop"
    ],
    categoria: "Oaxaqueña"
  },
  {
    id: 3,
    nombre: "Carmen Rodríguez",
    especialidad: "Mariscos frescos",
    foto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    ubicacion: "Cancún",
    precio: 180,
    rating: 4.7,
    resenas: 38,
    descripcion: "Maestra en la preparación de mariscos frescos. Especializada en ceviches y platillos de la costa mexicana.",
    fotos: [
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop"
    ],
    categoria: "Mariscos"
  },
  {
    id: 4,
    nombre: "Diego Sánchez",
    especialidad: "Postres artesanales",
    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    ubicacion: "Monterrey",
    precio: 100,
    rating: 4.9,
    resenas: 61,
    descripcion: "Pastelero profesional con experiencia en postres gourmet. Realizo tartas, pasteles y postres personalizados.",
    fotos: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop"
    ],
    categoria: "Postres"
  },
  {
    id: 5,
    nombre: "Rosa García",
    especialidad: "Cocina vegana",
    foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    ubicacion: "Playa del Carmen",
    precio: 130,
    rating: 4.6,
    resenas: 29,
    descripcion: "Cocinera especializada en gastronomía vegana contemporánea. Platillos nutritivos y deliciosos sin ingredientes de origen animal.",
    fotos: [
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop"
    ],
    categoria: "Saludable"
  },
  {
    id: 6,
    nombre: "Carlos Mendoza",
    especialidad: "Asados y carnes",
    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    ubicacion: "Guadalajara",
    precio: 160,
    rating: 4.8,
    resenas: 44,
    descripcion: "Maestro en la preparación de carnes a la parrilla. Especialista en asados argentinos y carnes premium.",
    fotos: [
      "https://images.unsplash.com/photo-1555939594-58d7cb561911?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1555939594-58d7cb561911?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1555939594-58d7cb561911?w=600&h=400&fit=crop"
    ],
    categoria: "Carnes"
  }
];

export const mockMessages = [
  {
    id: 1,
    sender: "chef",
    text: "¡Hola! Gracias por contactarme. ¿En qué puedo ayudarte?",
    timestamp: new Date(Date.now() - 3600000)
  },
  {
    id: 2,
    sender: "user",
    text: "Hola María, me gustaría hacer una reserva para este fin de semana",
    timestamp: new Date(Date.now() - 1800000)
  },
  {
    id: 3,
    sender: "chef",
    text: "Perfecto, tengo disponibilidad el sábado y el domingo. ¿Qué tipo de servicio te interesa?",
    timestamp: new Date(Date.now() - 600000)
  }
];
