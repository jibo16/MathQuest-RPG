// Shop items — cosmetics, boosts, and collectibles

export const shopItems = [
    // Avatar frames
    { id: 'frame_silver', name: 'Marco Plateado', description: 'Un elegante marco plateado para tu avatar', category: 'frames', price: 100, icon: '🪞', rarity: 'common' },
    { id: 'frame_gold', name: 'Marco Dorado', description: 'Marco brillante de oro', category: 'frames', price: 300, icon: '✨', rarity: 'rare' },
    { id: 'frame_crystal', name: 'Marco Cristalino', description: 'Marco de cristal puro con destellos', category: 'frames', price: 800, icon: '💎', rarity: 'epic' },
    { id: 'frame_cosmic', name: 'Marco Cósmico', description: 'Un marco de energía cósmica', category: 'frames', price: 2000, icon: '🌌', rarity: 'legendary' },

    // Titles
    { id: 'title_scholar', name: 'Título: Erudito', description: 'Muestra "Erudito" junto a tu nombre', category: 'titles', price: 150, icon: '📜', rarity: 'common' },
    { id: 'title_wizard', name: 'Título: Mago Matemático', description: 'Muestra "Mago Matemático" junto a tu nombre', category: 'titles', price: 500, icon: '🧙', rarity: 'rare' },
    { id: 'title_legend', name: 'Título: Leyenda Numérica', description: 'Muestra "Leyenda Numérica" junto a tu nombre', category: 'titles', price: 1500, icon: '👑', rarity: 'legendary' },

    // XP Boosts
    { id: 'xp_boost_small', name: 'Poción de XP', description: '+25% XP durante 10 ejercicios', category: 'boosts', price: 80, icon: '🧪', rarity: 'common', uses: 1, effect: { type: 'xp_multiplier', value: 1.25, duration: 10 } },
    { id: 'xp_boost_large', name: 'Elixir de XP', description: '+50% XP durante 20 ejercicios', category: 'boosts', price: 250, icon: '⚗️', rarity: 'rare', uses: 1, effect: { type: 'xp_multiplier', value: 1.5, duration: 20 } },

    // Streak shields
    { id: 'streak_shield', name: 'Escudo de Racha', description: 'Protege tu racha por 1 día sin jugar', category: 'boosts', price: 200, icon: '🛡️', rarity: 'rare', uses: 1, effect: { type: 'streak_shield', duration: 1 } },

    // Themes
    { id: 'theme_ocean', name: 'Tema Océano', description: 'Cambia los colores a tonos oceánicos', category: 'themes', price: 400, icon: '🌊', rarity: 'rare' },
    { id: 'theme_forest', name: 'Tema Bosque', description: 'Verde profundo y tonos naturales', category: 'themes', price: 400, icon: '🌲', rarity: 'rare' },
    { id: 'theme_fire', name: 'Tema Fuego', description: 'Rojo ardiente y naranja intenso', category: 'themes', price: 400, icon: '🔥', rarity: 'rare' },
    { id: 'theme_galaxy', name: 'Tema Galaxia', description: 'Colores del espacio profundo', category: 'themes', price: 1000, icon: '🌌', rarity: 'epic' },
];

export const rarityColors = {
    common: '#9ca3af',
    rare: '#60a5fa',
    epic: '#a78bfa',
    legendary: '#fbbf24',
};

export function getItemsByCategory(category) {
    return shopItems.filter(i => i.category === category);
}

export const shopCategories = [
    { id: 'frames', name: 'Marcos', icon: '🖼️' },
    { id: 'titles', name: 'Títulos', icon: '📜' },
    { id: 'boosts', name: 'Potenciadores', icon: '🧪' },
    { id: 'themes', name: 'Temas', icon: '🎨' },
];
