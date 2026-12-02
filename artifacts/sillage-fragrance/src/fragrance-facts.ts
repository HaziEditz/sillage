export type FragranceFact = {
  name: string;
  brand: string;
  audience: 'Men' | 'Women' | 'Unisex';
  concentration: string;
  scentFamily: string;
  notes: string[];
  aliases?: string[];
};

const facts: FragranceFact[] = [
  { name: 'Khamrah', brand: 'Lattafa', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Oriental gourmand', notes: ['Dates', 'Cinnamon', 'Praline', 'Vanilla', 'Tonka bean', 'Amber'], aliases: ['khamrah lattafa'] },
  { name: 'Khamrah Qahwa', brand: 'Lattafa', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Oriental gourmand', notes: ['Coffee', 'Cardamom', 'Cinnamon', 'Praline', 'Vanilla', 'Tonka bean'] },
  { name: 'Asad', brand: 'Lattafa', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Spicy woody', notes: ['Black pepper', 'Pineapple', 'Coffee', 'Tobacco', 'Vanilla', 'Amber'] },
  { name: 'Asad Bourbon', brand: 'Lattafa', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Spicy woody', notes: ['Lavender', 'Pink pepper', 'Bourbon', 'Cacao', 'Vanilla', 'Amber'] },
  { name: 'Yara', brand: 'Lattafa', audience: 'Women', concentration: 'Eau de Parfum', scentFamily: 'Gourmand floral', notes: ['Tropical fruits', 'Orchid', 'Vanilla', 'Musk', 'Sandalwood'] },
  { name: 'Yara Moi', brand: 'Lattafa', audience: 'Women', concentration: 'Eau de Parfum', scentFamily: 'Floral fruity', notes: ['Peach', 'Jasmine', 'Vanilla', 'Sandalwood', 'Musk'] },
  { name: 'Qaed Al Fursan', brand: 'Lattafa', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Fruity woody', notes: ['Pineapple', 'Bergamot', 'Birch', 'Jasmine', 'Musk', 'Vanilla'] },
  { name: 'Fakhar', brand: 'Lattafa', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aromatic fresh', notes: ['Apple', 'Ginger', 'Sage', 'Juniper', 'Ambergris', 'Cedar'] },
  { name: 'Fakhar Black', brand: 'Lattafa', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aromatic fresh', notes: ['Apple', 'Ginger', 'Sage', 'Tonka bean', 'Cedar'] },
  { name: 'Oud for Glory', brand: 'Lattafa', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Woody spicy', notes: ['Saffron', 'Nutmeg', 'Lavender', 'Oud', 'Patchouli', 'Musk'], aliases: ['badee al oud', "bade'e al oud"] },
  { name: 'Raghba', brand: 'Lattafa', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Oriental', notes: ['Sugar', 'Vanilla', 'Oud', 'Musk'] },
  { name: 'Eclaire', brand: 'Lattafa', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Gourmand', notes: ['Caramel', 'Milk', 'Honey', 'Vanilla', 'Sugar', 'Praline'] },
  { name: 'Angham', brand: 'Lattafa', audience: 'Women', concentration: 'Eau de Parfum', scentFamily: 'Floral amber', notes: ['Ginger', 'Pink pepper', 'Jasmine', 'Vanilla', 'Praline', 'Amber'] },
  { name: 'His Confession', brand: 'Lattafa', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Amber woody', notes: ['Lavender', 'Cardamom', 'Iris', 'Vanilla', 'Sandalwood', 'Amber'] },
  { name: 'The Kingdom', brand: 'Lattafa', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aromatic spicy', notes: ['Lavender', 'Mint', 'Apple', 'Tonka bean', 'Vanilla', 'Amber'] },
  { name: 'Vintage Radio', brand: 'Lattafa', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Fruity woody', notes: ['Plum', 'Bergamot', 'Sage', 'Vanilla', 'Oud', 'Amber'] },
  { name: 'Hawas', brand: 'Rasasi', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aquatic fruity', notes: ['Apple', 'Cinnamon', 'Bergamot', 'Plum', 'Ambergris', 'Musk'] },
  { name: 'Hawas Ice', brand: 'Rasasi', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aquatic fresh', notes: ['Mint', 'Apple', 'Bergamot', 'Plum', 'Ambergris', 'Driftwood'] },
  { name: 'Hawas Elixir', brand: 'Rasasi', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Amber woody', notes: ['Bergamot', 'Cardamom', 'Lavender', 'Vanilla', 'Tonka bean', 'Amber'] },
  { name: 'La Yuqawam', brand: 'Rasasi', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Leather spicy', notes: ['Raspberry', 'Saffron', 'Jasmine', 'Leather', 'Amber', 'Woody notes'] },
  { name: 'Kismet Magic', brand: 'Maison Alhambra', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Oriental gourmand', notes: ['Cinnamon', 'Cognac', 'Tonka bean', 'Vanilla', 'Praline', 'Oak'], aliases: ['kismet angel'] },
  { name: 'Fabulo Intense', brand: 'Maison Alhambra', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Amber floral', notes: ['Saffron', 'Jasmine', 'Amberwood', 'Cedar', 'Fir resin'] },
  { name: 'Salvo', brand: 'Maison Alhambra', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aromatic spicy', notes: ['Bergamot', 'Pepper', 'Lavender', 'Ambroxan', 'Cedar', 'Vanilla'] },
  { name: 'Salvo Elixir', brand: 'Maison Alhambra', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Spicy woody', notes: ['Cinnamon', 'Nutmeg', 'Cardamom', 'Lavender', 'Tonka bean', 'Amber'] },
  { name: 'Tobacco Touch', brand: 'Maison Alhambra', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Tobacco vanilla', notes: ['Tobacco', 'Spices', 'Vanilla', 'Tonka bean', 'Dried fruit', 'Cacao'] },
  { name: 'Yeah Man', brand: 'Maison Alhambra', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aromatic fresh', notes: ['Apple', 'Ginger', 'Sage', 'Juniper', 'Amberwood', 'Tonka bean'], aliases: ['yeah!'] },
  { name: 'Victorioso', brand: 'Maison Alhambra', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aquatic fresh', notes: ['Grapefruit', 'Marine notes', 'Bay leaf', 'Guaiac wood', 'Ambergris'] },
  { name: 'Lovely Cherie', brand: 'Maison Alhambra', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Cherry gourmand', notes: ['Cherry', 'Almond', 'Rose', 'Tonka bean', 'Vanilla', 'Sandalwood'] },
  { name: 'Club de Nuit Intense Man', brand: 'Armaf', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Fruity woody', notes: ['Lemon', 'Pineapple', 'Birch', 'Jasmine', 'Musk', 'Vanilla'], aliases: ['cdnim', 'club de nuit intense', 'armaf cdnim'] },
  { name: 'Club de Nuit Sillage', brand: 'Armaf', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Citrus musky', notes: ['Bergamot', 'Lavender', 'Violet', 'Musk', 'Ambergris'] },
  { name: 'Club de Nuit Untold', brand: 'Armaf', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Amber floral', notes: ['Saffron', 'Jasmine', 'Amberwood', 'Cedar', 'Sugar'] },
  { name: 'Club de Nuit Milestone', brand: 'Armaf', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Marine fruity', notes: ['Sea salt', 'Bergamot', 'Melon', 'Violet', 'Musk', 'Ambergris'] },
  { name: '9pm', brand: 'Afnan', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Sweet spicy', notes: ['Apple', 'Cinnamon', 'Lavender', 'Vanilla', 'Tonka bean', 'Amber'] },
  { name: 'Supremacy Collector’s Edition', brand: 'Afnan', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Fruity woody', notes: ['Pineapple', 'Bergamot', 'Birch', 'Moss', 'Musk', 'Ambergris'], aliases: ['supremacy collectors edition', 'afnan supremacy'] },
  { name: 'Turathi Blue', brand: 'Afnan', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Woody citrus', notes: ['Grapefruit', 'Bergamot', 'Pepper', 'Incense', 'Amberwood', 'Cedar'] },
  { name: 'Liquid Brun', brand: 'French Avenue', audience: 'Unisex', concentration: 'Eau de Parfum', scentFamily: 'Vanilla gourmand', notes: ['Orange blossom', 'Cinnamon', 'Cardamom', 'Vanilla', 'Praline', 'Musk'] },
  { name: 'Eros', brand: 'Versace', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Aromatic vanilla', notes: ['Mint', 'Green apple', 'Lemon', 'Tonka bean', 'Vanilla', 'Amber'] },
  { name: 'Eros Flame', brand: 'Versace', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Spicy citrus', notes: ['Lemon', 'Pepper', 'Rosemary', 'Tonka bean', 'Vanilla', 'Cedar'] },
  { name: 'Dylan Blue', brand: 'Versace', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Aromatic fresh', notes: ['Bergamot', 'Grapefruit', 'Fig leaf', 'Violet', 'Incense', 'Musk'] },
  { name: 'Pour Homme', brand: 'Versace', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Citrus aromatic', notes: ['Lemon', 'Neroli', 'Rosewood', 'Tonka bean', 'Musk'] },
  { name: 'Bright Crystal', brand: 'Versace', audience: 'Women', concentration: 'Eau de Toilette', scentFamily: 'Floral fruity', notes: ['Yuzu', 'Pomegranate', 'Peony', 'Magnolia', 'Musk', 'Amber'] },
  { name: 'Y', brand: 'Yves Saint Laurent', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aromatic fresh', notes: ['Apple', 'Ginger', 'Sage', 'Geranium', 'Amberwood', 'Cedar'], aliases: ['ysl y', 'yves saint laurent y', 'y edp', 'y eau de parfum'] },
  { name: 'Y Le Parfum', brand: 'Yves Saint Laurent', audience: 'Men', concentration: 'Le Parfum', scentFamily: 'Aromatic woody', notes: ['Apple', 'Grapefruit', 'Sage', 'Geranium', 'Tonka bean', 'Cedar'] },
  { name: 'Myself', brand: 'Yves Saint Laurent', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Aromatic woody', notes: ['Bergamot', 'Orange', 'Lavender', 'Patchouli', 'Amber', 'Woody notes'] },
  { name: 'Libre', brand: 'Yves Saint Laurent', audience: 'Women', concentration: 'Eau de Parfum', scentFamily: 'Floral lavender', notes: ['Lavender', 'Orange blossom', 'Mandarin', 'Jasmine', 'Vanilla', 'Musk'] },
  { name: 'Black Opium', brand: 'Yves Saint Laurent', audience: 'Women', concentration: 'Eau de Parfum', scentFamily: 'Oriental vanilla', notes: ['Coffee', 'Pink pepper', 'Orange blossom', 'Jasmine', 'Vanilla', 'Patchouli'] },
  { name: 'La Nuit de L’Homme', brand: 'Yves Saint Laurent', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Spicy woody', notes: ['Cardamom', 'Bergamot', 'Cedar', 'Lavender', 'Cumin', 'Vetiver'] },
  { name: '1 Million', brand: 'Rabanne', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Spicy leather', notes: ['Blood mandarin', 'Grapefruit', 'Mint', 'Cinnamon', 'Rose', 'Leather', 'Amber'], aliases: ['one million', 'paco rabanne 1 million', 'rabbane 1 million'] },
  { name: '1 Million Elixir', brand: 'Rabanne', audience: 'Men', concentration: 'Parfum', scentFamily: 'Vanilla woody', notes: ['Apple', 'Davana', 'Cedar', 'Vanilla', 'Tonka bean'] },
  { name: 'Invictus', brand: 'Rabanne', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Aquatic fresh', notes: ['Grapefruit', 'Marine notes', 'Bay leaf', 'Jasmine', 'Guaiac wood', 'Ambergris'] },
  { name: 'Phantom', brand: 'Rabanne', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Lavender vanilla', notes: ['Lemon', 'Lavender', 'Vetiver', 'Vanilla', 'Lavender essence'] },
  { name: 'Olympéa', brand: 'Rabanne', audience: 'Women', concentration: 'Eau de Parfum', scentFamily: 'Floral vanilla', notes: ['Green mandarin', 'Jasmine', 'Vanilla', 'Salted vanilla', 'Ambergris', 'Sandalwood'] },
  { name: 'Le Male', brand: 'Jean Paul Gaultier', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Aromatic vanilla', notes: ['Mint', 'Lavender', 'Bergamot', 'Cinnamon', 'Vanilla', 'Tonka bean'] },
  { name: 'Le Male Elixir', brand: 'Jean Paul Gaultier', audience: 'Men', concentration: 'Parfum', scentFamily: 'Honey vanilla', notes: ['Lavender', 'Mint', 'Honey', 'Vanilla', 'Tonka bean', 'Benzoin'] },
  { name: 'Ultra Male', brand: 'Jean Paul Gaultier', audience: 'Men', concentration: 'Eau de Toilette', scentFamily: 'Sweet spicy', notes: ['Pear', 'Lavender', 'Cinnamon', 'Vanilla', 'Black vanilla', 'Amber'] },
  { name: 'Scandal', brand: 'Jean Paul Gaultier', audience: 'Women', concentration: 'Eau de Parfum', scentFamily: 'Honey floral', notes: ['Orange blossom', 'Gardenia', 'Honey', 'Patchouli', 'Caramel'] },
  { name: 'La Belle', brand: 'Jean Paul Gaultier', audience: 'Women', concentration: 'Eau de Parfum', scentFamily: 'Pear vanilla', notes: ['Pear', 'Bergamot', 'Vetiver', 'Vanilla', 'Tonka bean'] },
  { name: 'Polo 67', brand: 'Ralph Lauren', audience: 'Men', concentration: 'Eau de Parfum', scentFamily: 'Fresh woody', notes: ['Pineapple', 'Bergamot', 'Sage', 'Cedar', 'Vetiver'] },
];

function norm(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function lookupFragrance(input: string): { fact: FragranceFact; size: string } | null {
  const sizeMatch = input.match(/\b(\d+)\s*ml\b/i);
  const size = sizeMatch ? `${sizeMatch[1]}ml` : '100ml';
  const key = norm(input.replace(/\b\d+\s*ml\b/gi, '').replace(/^add\s+/i, ''));
  if (key.length < 2) return null;
  let best: { fact: FragranceFact; score: number } | null = null;
  for (const fact of facts) {
    const names = [fact.name, ...(fact.aliases ?? [])];
    const candidates = names.flatMap((name) => [norm(name), norm(`${fact.brand} ${name}`)]);
    for (const candidate of candidates) {
      if (candidate.length < 2) continue;
      let score = 0;
      if (candidate === key) score = 100;
      else if (key.includes(candidate) && candidate.length >= 4) score = 60 + candidate.length;
      else if (candidate.includes(key) && key.length >= 5) score = 40 + key.length;
      if (score > (best?.score ?? 0)) best = { fact, score };
    }
  }
  return best && best.score >= 40 ? { fact: best.fact, size } : null;
}
