export function sanitizeTranslation(text: string): string {
  let cleaned = text.trim();

  // Remove aspas ao redor se existirem
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }

  // Remove flechas e estruturas do tipo: "original" => "tradução"
  const arrowMatch = cleaned.match(/.*?=>\s*["']?(.*?)["']?$/);
  if (arrowMatch) {
    cleaned = arrowMatch[1] ?? "";
  }

  // Substitui underscores por espaço se não for técnico
  if (!cleaned.includes("SKU") && cleaned.includes("_")) {
    cleaned = cleaned.replace(/_/g, " ");
  }

  return cleaned.trim();
}

export const toCustomCollections: Record<string, string> = {
  "all-products": "todos-los-productos",
  "classic-leashes": "correas-clasicas",
  "throw-toys": "juguetes-para-lanzar",
  "chew-toys": "mordedores",
  "plush-toys": "peluche",
};

export const toSmartCollections: Record<string, string> = {
  "collars": "collares",
  "all-leashes": "todas-las-correas",
  "handsfree-leashes": "correas-manos-libres",
  "long-leashes": "correas-largas",
  "ultralight-harnesses": "arneses-ultraligeras",
  "shock-absorbing-leashes": "correas-amortiguadoras",
  "rope-leashes": "correas-de-cuerda",
  "all-harnesses": "todos-los-arneses",
  "harnesses-with-handle": "arneses-con-asa",
  "no-pull-harnesses": "arneses-antitirones",
  "h-harnesses": "arneses-en-h",
  "harnesses-with-handle-flyharness": "arneses-con-asa-flyharness",
  "zee-pinz": "zee-pinz",
  "dog-clothing": "ropa-para-perros",
  "coats-for-dogs": "impermeables-para-perros",
  "raincoats": "impermeables",
  "toys": "juguetes",
  "beds-and-suspended-beds": "camas-y-camas-elevadas",
  "suspended-beds": "camas-elevadas",
  "beds": "camas",
  "zee-bed-covers": "fundas-de-cama-zee-bed",
  "hygiene-accessories": "accesorios-de-higiene",
  "bowls": "comedores",
  "pee-pads": "empapadores-con-carbon",
  "bowls-and-mats": "comederos-y-alfombrillas",
  "all-bowls": "todos-los-comederos",
  "steel-bowls": "comedores-en-acero",
  "height-adjustable-bowls": "comederos-de-altura-regulable",
  "classic-bowls": "comedores-clasicos",
  "travel-bowls": "comedores-de-viaje",
  "under-bowl-mats": "alfombrillas-para-comedero",
  "all-cat-products": "todos-los-productos-para-gatos",
  "cat-collars": "collares-para-gatos",
  "cat-toys": "juguetes-para-gatos",
  "cat-harness-and-leash-set": "set-de-arnes-y-correa-para-gatos",
  "carries": "transportines",
  "scratchers": "rascadores",
  "beds-1": "camas-1",
};

export const toTypes: Record<string, string> = {
  "Airtag Holder": "Soporte para Airtag",
  "Backpack": "Mochila",
  "Bed Cover": "Funda de Cama",
  "Cable Saver": "Protector de Cable",
  "Cat Bed": "Cama para Gato",
  "Cat Carrier": "Transportín para Gato",
  "Cat Collar": "Collar para Gato",
  "Cat Harness + Leash": "Arnés + Correa para Gato",
  "Cat Toy": "Juguete para Gato",
  "Collar": "Collares",
  "Dog Bed": "Cama para Perro",
  "Dog Bowl": "Comedero para Perro",
  "Dog Collar": "Collar para Perro",
  "Dog Harness": "Arnés para Perro",
  "Dog Leash": "Correa para Perro",
  "Dog Raincoat": "Impermeable para Perro",
  "Dog Toy": "Juguete para Perro",
  "Galaxy Tag Holder": "Porta Galaxy Tag",
  "Harness": "Arnés",
  "ID Tag": "Placa de Identificación",
  "Key Cap": "Protector de Tecla",
  "Keychain": "Llavero",
  "Leash": "Correa",
  "Leash Hanger": "Colgador de Correa",
  "Pad": "Empapadores",
  "Pinz": "Pinz",
  "Poop Bag Dispenser": "Dispensador de Bolsas para Excrementos",
  "Sticker": "Adhesivo",
  "Zee.Mat": "Zee.Mat",
}
