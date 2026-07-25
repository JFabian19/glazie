export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
  destacado?: boolean;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "postres-cuchareables",
    nombre: "🥄 Postres Cuchareables",
    items: [
      {
        nombre: "Chocofudge",
        descripcion: "Bizcocho húmedo de chocolate con capas generosas de cremoso fudge artesanal.",
        precio: "S/ 12.00",
        imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
        destacado: true
      },
      {
        nombre: "Tres Leches",
        descripcion: "Esponjoso bizcocho impregnado en nuestra mezcla secreta de tres leches y suave crema.",
        precio: "S/ 12.00",
        imagen: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Alfajor con Fresas",
        descripcion: "Cuchareable de suave masa de alfajor, abundante manjar de olla y fresas frescas cortadas.",
        precio: "S/ 12.00",
        imagen: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
        destacado: true
      },
      {
        nombre: "Pie de Limón",
        descripcion: "Base crocante de galleta de mantequilla, suave crema cítrica de limón y merengue tostado.",
        precio: "S/ 12.00",
        imagen: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Vainilla con Manjar y Fresas",
        descripcion: "Bizcocho esponjoso de vainilla, finas capas de manjar artesanal y trozos de fresas maduras.",
        precio: "S/ 12.00",
        imagen: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "cookies",
    nombre: "🍪 Cookies",
    items: [
      {
        nombre: "Cookie de Chocolate",
        descripcion: "Galleta recién horneada crujiente por fuera con trozos gigantes de chocolate premium.",
        precio: "S/ 8.00",
        imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
        destacado: true
      },
      {
        nombre: "Cookie Cookies & Cream",
        descripcion: "Deliciosa galleta de vainilla horneada con trozos de galleta Oreo y chispas de chocolate blanco.",
        precio: "S/ 8.00",
        imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Cookie rellena de Fudge",
        descripcion: "Galleta dorada con centro suave y derretido de fudge de chocolate artesanal.",
        precio: "S/ 8.00",
        imagen: "https://images.unsplash.com/photo-1607920592519-bab4d7db727d?auto=format&fit=crop&w=600&q=80",
        destacado: true
      },
      {
        nombre: "Cookie rellena de Manjar",
        descripcion: "Nuestra clásica receta horneada rellena con abundante manjar de olla suave y cremoso.",
        precio: "S/ 8.00",
        imagen: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "empanadas",
    nombre: "🥟 Empanadas",
    items: [
      {
        nombre: "Empanada de Jamón y Queso",
        descripcion: "Masa hojaldrada dorada al horno rellena de fino jamón seleccionado y abundante queso derretido.",
        precio: "S/ 8.00",
        imagen: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "bebidas",
    nombre: "🥤 Bebidas",
    items: [
      {
        nombre: "Jugo Surtido",
        descripcion: "Combinación refrescante y nutritiva de frutas seleccionadas 100% naturales.",
        precio: "S/ 8.00",
        imagen: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Jugo de Piña",
        descripcion: "Jugo natural elaborado con piña golden fresca, dulce y extremadamente refrescante.",
        precio: "S/ 7.00",
        imagen: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Jugo de Fresa con Leche",
        descripcion: "Cremoso batido de fresas frescas licuadas con leche entera rica y suave.",
        precio: "S/ 10.00",
        imagen: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
        destacado: true
      }
    ]
  },
  {
    id: "boxes-alfajores",
    nombre: "📦 Boxes de Alfajores",
    items: [
      {
        nombre: "Box de Alfajores Clásicos (10 unidades)",
        descripcion: "10 suaves alfajores tradicionales de masa de maicena rellenos de cremoso manjar blanco.",
        precio: "S/ 16.00",
        imagen: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Box de Alfajores Bañados en Chocolate (10 unidades)",
        descripcion: "10 alfajores artesanales cubiertos completamente con fina capa de cobertura de chocolate.",
        precio: "S/ 20.00",
        imagen: "https://images.unsplash.com/photo-1575224300306-1b8da36134ec?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Box de Alfajores con Chispas de Chocolate (10 unidades)",
        descripcion: "10 alfajores suaves con chispas de chocolate horneadas en la masa y rellenos de manjar.",
        precio: "S/ 18.00",
        imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Box Mixto (12 unidades)",
        descripcion: "12 unidades: 4 clásicos + 4 bañados en chocolate + 4 con chispas de chocolate. ¡La combinación perfecta!",
        precio: "S/ 22.00",
        imagen: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
        destacado: true
      }
    ]
  },
  {
    id: "combos",
    nombre: "🎁 Combos",
    items: [
      {
        nombre: "Combo Dúo Glazie",
        descripcion: "Elige 2 postres cuchareables a tu elección para compartir o regalar el doble de dulzura.",
        precio: "S/ 22.00",
        imagen: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80",
        destacado: true
      },
      {
        nombre: "Combo Empanada + Jugo",
        descripcion: "Empanada de Jamón y Queso caliente + Jugo surtido o de piña 100% natural a elección.",
        precio: "S/ 15.00",
        imagen: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
      }
    ]
  }
];
