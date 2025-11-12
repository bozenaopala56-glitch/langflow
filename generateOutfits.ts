interface WardrobeItem {
  id: string;
  name: string;
  type: 'trousers' | 'upper_layer' | 'accessory';
  texture: 'glossy' | 'matte' | 'wool' | 'cotton' | 'leather';
  season: 'winter' | 'summer' | 'all';
}

interface Outfit {
  id: string;
  itemCodes: string[];
  description: string;
}

const wardrobe: WardrobeItem[] = [
  // Trousers
  { id: 'T1', name: 'Black Chinos', type: 'trousers', texture: 'cotton', season: 'all' },
  { id: 'T2', name: 'Blue Jeans', type: 'trousers', texture: 'cotton', season: 'all' },
  { id: 'T3', name: 'Gray Wool Pants', type: 'trousers', texture: 'wool', season: 'winter' },
  { id: 'T4', name: 'Khaki Shorts', type: 'trousers', texture: 'cotton', season: 'summer' },
  { id: 'T5', name: 'Navy Dress Pants', type: 'trousers', texture: 'cotton', season: 'all' },
  { id: 'T6', name: 'White Linen Pants', type: 'trousers', texture: 'cotton', season: 'summer' },
  { id: 'T7', name: 'Brown Corduroy Pants', type: 'trousers', texture: 'cotton', season: 'all' },
  { id: 'T8', name: 'Black Leather Pants', type: 'trousers', texture: 'leather', season: 'all' },

  // Upper Layers
  { id: 'UL1', name: 'White Henley', type: 'upper_layer', texture: 'cotton', season: 'all' },
  { id: 'UL2', name: 'Blue Button-Down Shirt', type: 'upper_layer', texture: 'cotton', season: 'all' },
  { id: 'UL3', name: 'Gray V-Neck Sweater', type: 'upper_layer', texture: 'wool', season: 'winter' },
  { id: 'UL4', name: 'Black Cardigan', type: 'upper_layer', texture: 'wool', season: 'all' },
  { id: 'UL5', name: 'Striped Polo', type: 'upper_layer', texture: 'cotton', season: 'summer' },
  { id: 'UL6', name: 'Green Henley', type: 'upper_layer', texture: 'cotton', season: 'all' },
  { id: 'UL7', name: 'Red V-Neck', type: 'upper_layer', texture: 'wool', season: 'winter' },
  { id: 'UL8', name: 'White T-Shirt', type: 'upper_layer', texture: 'cotton', season: 'summer' },
  { id: 'UL9', name: 'Navy Blazer', type: 'upper_layer', texture: 'wool', season: 'all' },
  { id: 'UL10', name: 'Beige Sweater', type: 'upper_layer', texture: 'wool', season: 'winter' },
  { id: 'UL11', name: 'Black Leather Jacket', type: 'upper_layer', texture: 'leather', season: 'all' },
  { id: 'UL12', name: 'Denim Jacket', type: 'upper_layer', texture: 'cotton', season: 'all' },
  { id: 'UL13', name: 'Cream Cardigan', type: 'upper_layer', texture: 'wool', season: 'all' },
  { id: 'UL14', name: 'Blue Henley', type: 'upper_layer', texture: 'cotton', season: 'all' },
  { id: 'UL15', name: 'Gray Hoodie', type: 'upper_layer', texture: 'cotton', season: 'all' },

  // Accessories
  { id: 'A1', name: 'Wool Scarf', type: 'accessory', texture: 'wool', season: 'winter' },
  { id: 'A2', name: 'Leather Belt', type: 'accessory', texture: 'leather', season: 'all' },
  { id: 'A3', name: 'Silk Tie', type: 'accessory', texture: 'glossy', season: 'all' },
  { id: 'A4', name: 'Cotton Hat', type: 'accessory', texture: 'cotton', season: 'summer' },
  { id: 'A5', name: 'Leather Gloves', type: 'accessory', texture: 'leather', season: 'winter' },
];

function generateOutfits(): Outfit[] {
  const trousers = wardrobe.filter(item => item.type === 'trousers');
  const upperLayers = wardrobe.filter(item => item.type === 'upper_layer');
  const accessories = wardrobe.filter(item => item.type === 'accessory');

  const outfits: Outfit[] = [];
  let outfitId = 1;

  // Generate combinations
  for (const trouser of trousers) {
    for (let i = 0; i < upperLayers.length; i++) {
      for (let j = i + 1; j < upperLayers.length; j++) {
        const ul1 = upperLayers[i];
        const ul2 = upperLayers[j];
        // Check for additional upper layers if needed, but for simplicity, at least 2
        // For now, just 2 upper layers

        // Filter rules
        if (ul1.texture === 'glossy' && ul2.texture === 'glossy') continue; // incompatible textures
        if (trouser.season !== 'all' && ul1.season !== 'all' && trouser.season !== ul1.season) continue;
        if (trouser.season !== 'all' && ul2.season !== 'all' && trouser.season !== ul2.season) continue;
        if (ul1.season !== 'all' && ul2.season !== 'all' && ul1.season !== ul2.season) continue;

        // Accessories
        for (const acc of [null, ...accessories]) {
          if (acc) {
            // Seasonal check for accessory
            if (acc.season !== 'all' && trouser.season !== 'all' && acc.season !== trouser.season) continue;
            if (acc.season !== 'all' && ul1.season !== 'all' && acc.season !== ul1.season) continue;
            if (acc.season !== 'all' && ul2.season !== 'all' && acc.season !== ul2.season) continue;
            // Scarf only with sufficient layers (assume with cardigan or sweater)
            if (acc.name.includes('Scarf') && !ul1.name.includes('Cardigan') && !ul1.name.includes('Sweater') && !ul2.name.includes('Cardigan') && !ul2.name.includes('Sweater')) continue;
          }

          const itemCodes = [trouser.id, ul1.id, ul2.id];
          if (acc) itemCodes.push(acc.id);

          // Check for near-duplicates: sort codes and check uniqueness
          const sortedCodes = itemCodes.sort().join(',');
          if (outfits.some(o => o.itemCodes.sort().join(',') === sortedCodes)) continue;

          const description = `${ul1.name} over ${ul2.name} with ${trouser.name}${acc ? ` and ${acc.name}` : ''}`;

          outfits.push({
            id: `O${outfitId++}`,
            itemCodes,
            description
          });
        }
      }
    }
  }

  return outfits;
}

const outfits = generateOutfits();
console.log(`Generated ${outfits.length} outfits`);
console.log(JSON.stringify(outfits.slice(0, 10), null, 2)); // Sample first 10