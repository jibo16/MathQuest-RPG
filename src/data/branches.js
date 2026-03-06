// Math branches and subtopics

export const branches = [
    {
        id: 'arithmetic',
        name: 'Aritmética',
        icon: '➕',
        color: '#60a5fa',
        gradient: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
        description: 'Suma, resta, multiplicación y división',
        subtopics: ['Suma', 'Resta', 'Multiplicación', 'División', 'Operaciones mixtas'],
        unlockLevel: 1,
    },
    {
        id: 'fractions',
        name: 'Fracciones',
        icon: '🔢',
        color: '#a78bfa',
        gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
        description: 'Operaciones con fracciones y decimales',
        subtopics: ['Suma de fracciones', 'Resta de fracciones', 'Multiplicación', 'Conversión'],
        unlockLevel: 2,
    },
    {
        id: 'percentages',
        name: 'Porcentajes',
        icon: '📊',
        color: '#34d399',
        gradient: 'linear-gradient(135deg, #059669, #34d399)',
        description: 'Cálculo y aplicación de porcentajes',
        subtopics: ['Porcentaje básico', 'Descuentos', 'Incrementos', 'Porcentaje inverso'],
        unlockLevel: 2,
    },
    {
        id: 'powers',
        name: 'Potencias',
        icon: '⚡',
        color: '#fbbf24',
        gradient: 'linear-gradient(135deg, #d97706, #fbbf24)',
        description: 'Potencias, raíces y exponentes',
        subtopics: ['Cuadrados', 'Cubos', 'Potencias altas', 'Raíces'],
        unlockLevel: 3,
    },
    {
        id: 'algebra',
        name: 'Álgebra',
        icon: '🔮',
        color: '#f472b6',
        gradient: 'linear-gradient(135deg, #db2777, #f472b6)',
        description: 'Variables, expresiones y ecuaciones',
        subtopics: ['Ecuaciones simples', 'Expresiones', 'Factorización', 'Sistemas'],
        unlockLevel: 3,
    },
    {
        id: 'geometry',
        name: 'Geometría',
        icon: '📐',
        color: '#22d3ee',
        gradient: 'linear-gradient(135deg, #0891b2, #22d3ee)',
        description: 'Figuras, áreas, perímetros y volúmenes',
        subtopics: ['Rectángulos', 'Triángulos', 'Círculos', 'Volúmenes'],
        unlockLevel: 4,
    },
    {
        id: 'equations',
        name: 'Ecuaciones',
        icon: '⚖️',
        color: '#fb923c',
        gradient: 'linear-gradient(135deg, #ea580c, #fb923c)',
        description: 'Ecuaciones lineales y cuadráticas',
        subtopics: ['Lineales', 'Con paréntesis', 'Sistemas 2x2', 'Cuadráticas'],
        unlockLevel: 5,
    },
    {
        id: 'statistics',
        name: 'Estadística',
        icon: '📈',
        color: '#e879f9',
        gradient: 'linear-gradient(135deg, #a21caf, #e879f9)',
        description: 'Media, mediana, moda y probabilidad',
        subtopics: ['Promedio', 'Mediana', 'Moda', 'Probabilidad básica'],
        unlockLevel: 5,
    },
];

export function getBranchById(id) {
    return branches.find(b => b.id === id);
}

export function getUnlockedBranches(level) {
    return branches.filter(b => level >= b.unlockLevel);
}

export function getLockedBranches(level) {
    return branches.filter(b => level < b.unlockLevel);
}
