// Skill tree data — nodes per branch with prerequisites

export const skillTreeData = {
    arithmetic: {
        name: 'Aritmética',
        nodes: [
            { id: 'arith_1', name: 'Suma Básica', description: '+1 dificultad máxima', x: 0, y: 0, cost: 1, requires: [], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'arith_2', name: 'Resta Rápida', description: '+10% velocidad XP', x: -1, y: 1, cost: 2, requires: ['arith_1'], effect: { type: 'xp_bonus', value: 0.1 } },
            { id: 'arith_3', name: 'Multiplicación', description: 'Desbloquea multiplicación avanzada', x: 1, y: 1, cost: 2, requires: ['arith_1'], effect: { type: 'unlock_subtopic', value: 'multiplication_advanced' } },
            { id: 'arith_4', name: 'División Maestra', description: '+20% XP en aritmética', x: 0, y: 2, cost: 3, requires: ['arith_2', 'arith_3'], effect: { type: 'branch_xp_bonus', value: 0.2 } },
        ],
    },
    algebra: {
        name: 'Álgebra',
        nodes: [
            { id: 'alg_1', name: 'Variables', description: 'Comprende las variables', x: 0, y: 0, cost: 1, requires: [], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'alg_2', name: 'Expresiones', description: '+10% XP en álgebra', x: -1, y: 1, cost: 2, requires: ['alg_1'], effect: { type: 'xp_bonus', value: 0.1 } },
            { id: 'alg_3', name: 'Ecuaciones Simples', description: 'Desbloquea ecuaciones nivel 2', x: 1, y: 1, cost: 2, requires: ['alg_1'], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'alg_4', name: 'Factorización', description: '+25% XP en álgebra', x: 0, y: 2, cost: 4, requires: ['alg_2', 'alg_3'], effect: { type: 'branch_xp_bonus', value: 0.25 } },
        ],
    },
    geometry: {
        name: 'Geometría',
        nodes: [
            { id: 'geo_1', name: 'Formas Básicas', description: 'Comprende rectángulos y triángulos', x: 0, y: 0, cost: 1, requires: [], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'geo_2', name: 'Perímetros', description: '+10% XP en geometría', x: -1, y: 1, cost: 2, requires: ['geo_1'], effect: { type: 'xp_bonus', value: 0.1 } },
            { id: 'geo_3', name: 'Áreas', description: 'Desbloquea figuras avanzadas', x: 1, y: 1, cost: 2, requires: ['geo_1'], effect: { type: 'unlock_subtopic', value: 'areas_advanced' } },
            { id: 'geo_4', name: 'Volúmenes', description: '+30% XP en geometría', x: 0, y: 2, cost: 4, requires: ['geo_2', 'geo_3'], effect: { type: 'branch_xp_bonus', value: 0.3 } },
        ],
    },
    fractions: {
        name: 'Fracciones',
        nodes: [
            { id: 'frac_1', name: 'Fracciones Simples', description: 'Comprende fracciones básicas', x: 0, y: 0, cost: 1, requires: [], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'frac_2', name: 'MCM/MCD', description: '+15% XP en fracciones', x: 0, y: 1, cost: 2, requires: ['frac_1'], effect: { type: 'xp_bonus', value: 0.15 } },
            { id: 'frac_3', name: 'Operaciones Mixtas', description: '+20% XP en fracciones', x: 0, y: 2, cost: 3, requires: ['frac_2'], effect: { type: 'branch_xp_bonus', value: 0.2 } },
        ],
    },
    percentages: {
        name: 'Porcentajes',
        nodes: [
            { id: 'pct_1', name: 'Porcentaje Básico', description: 'Calcula porcentajes simples', x: 0, y: 0, cost: 1, requires: [], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'pct_2', name: 'Descuentos', description: '+10% XP', x: 0, y: 1, cost: 2, requires: ['pct_1'], effect: { type: 'xp_bonus', value: 0.1 } },
            { id: 'pct_3', name: 'Porcentaje Inverso', description: '+25% XP en porcentajes', x: 0, y: 2, cost: 3, requires: ['pct_2'], effect: { type: 'branch_xp_bonus', value: 0.25 } },
        ],
    },
    powers: {
        name: 'Potencias',
        nodes: [
            { id: 'pow_1', name: 'Cuadrados', description: 'Domina los cuadrados', x: 0, y: 0, cost: 1, requires: [], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'pow_2', name: 'Cubos', description: '+10% XP en potencias', x: 0, y: 1, cost: 2, requires: ['pow_1'], effect: { type: 'xp_bonus', value: 0.1 } },
            { id: 'pow_3', name: 'Exponentes Altos', description: '+25% XP en potencias', x: 0, y: 2, cost: 3, requires: ['pow_2'], effect: { type: 'branch_xp_bonus', value: 0.25 } },
        ],
    },
    equations: {
        name: 'Ecuaciones',
        nodes: [
            { id: 'eq_1', name: 'Ecuaciones Lineales', description: 'Resuelve ecuaciones de primer grado', x: 0, y: 0, cost: 1, requires: [], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'eq_2', name: 'Sistemas', description: '+15% XP en ecuaciones', x: 0, y: 1, cost: 3, requires: ['eq_1'], effect: { type: 'xp_bonus', value: 0.15 } },
            { id: 'eq_3', name: 'Cuadráticas', description: '+30% XP en ecuaciones', x: 0, y: 2, cost: 4, requires: ['eq_2'], effect: { type: 'branch_xp_bonus', value: 0.3 } },
        ],
    },
    statistics: {
        name: 'Estadística',
        nodes: [
            { id: 'stat_1', name: 'Promedio', description: 'Comprende la media', x: 0, y: 0, cost: 1, requires: [], effect: { type: 'max_difficulty', value: 1 } },
            { id: 'stat_2', name: 'Mediana y Moda', description: '+10% XP en estadística', x: 0, y: 1, cost: 2, requires: ['stat_1'], effect: { type: 'xp_bonus', value: 0.1 } },
            { id: 'stat_3', name: 'Probabilidad', description: '+25% XP en estadística', x: 0, y: 2, cost: 3, requires: ['stat_2'], effect: { type: 'branch_xp_bonus', value: 0.25 } },
        ],
    },
};

export function getSkillTreeForBranch(branchId) {
    return skillTreeData[branchId] || null;
}

export function canUnlockNode(node, unlockedNodes) {
    if (node.requires.length === 0) return true;
    return node.requires.every(reqId => unlockedNodes.includes(reqId));
}
