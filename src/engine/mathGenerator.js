// Math exercise generator — procedural problems per branch & difficulty

const BRANCHES = {
  arithmetic: 'Aritmética',
  fractions: 'Fracciones',
  algebra: 'Álgebra',
  geometry: 'Geometría',
  percentages: 'Porcentajes',
  powers: 'Potencias',
  equations: 'Ecuaciones',
  statistics: 'Estadística',
};

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

const generators = {
  arithmetic(difficulty) {
    const maxNum = difficulty * 12;
    const ops = difficulty <= 3 ? ['+', '-'] : ['+', '-', '×', '÷'];
    const op = pick(ops);
    let a, b, answer, question;

    switch (op) {
      case '+':
        a = randInt(1, maxNum);
        b = randInt(1, maxNum);
        answer = a + b;
        question = `${a} + ${b}`;
        break;
      case '-':
        a = randInt(1, maxNum);
        b = randInt(1, a);
        answer = a - b;
        question = `${a} - ${b}`;
        break;
      case '×':
        a = randInt(2, Math.min(maxNum, 15));
        b = randInt(2, Math.min(maxNum, 15));
        answer = a * b;
        question = `${a} × ${b}`;
        break;
      case '÷':
        b = randInt(2, Math.min(maxNum, 12));
        answer = randInt(1, Math.min(maxNum, 15));
        a = b * answer;
        question = `${a} ÷ ${b}`;
        break;
    }

    return { question, answer, hint: `Operación: ${op}` };
  },

  fractions(difficulty) {
    const maxDen = 2 + difficulty * 2;
    const ops = difficulty <= 3 ? ['+', '-'] : ['+', '-', '×'];
    const op = pick(ops);
    const d1 = randInt(2, maxDen);
    const d2 = randInt(2, maxDen);
    const n1 = randInt(1, d1 - 1);
    const n2 = randInt(1, d2 - 1);
    let answer, question;

    switch (op) {
      case '+':
        answer = round2((n1 / d1) + (n2 / d2));
        question = `${n1}/${d1} + ${n2}/${d2}`;
        break;
      case '-': {
        const big = Math.max(n1 / d1, n2 / d2);
        const small = Math.min(n1 / d1, n2 / d2);
        answer = round2(big - small);
        question = big === n1 / d1 ? `${n1}/${d1} - ${n2}/${d2}` : `${n2}/${d2} - ${n1}/${d1}`;
        break;
      }
      case '×':
        answer = round2((n1 * n2) / (d1 * d2));
        question = `${n1}/${d1} × ${n2}/${d2}`;
        break;
    }

    return {
      question: `Calcula: ${question}`,
      answer,
      hint: `Convierte a decimal y redondea a 2 decimales`,
      inputType: 'decimal',
    };
  },

  algebra(difficulty) {
    const x = randInt(1, 5 + difficulty * 2);
    const a = randInt(1, 3 + difficulty);
    const b = randInt(0, 10 + difficulty * 3);
    const result = a * x + b;
    return {
      question: `Si ${a}x + ${b} = ${result}, ¿cuánto vale x?`,
      answer: x,
      hint: `Despeja x: x = (${result} - ${b}) / ${a}`,
    };
  },

  geometry(difficulty) {
    const shapes = ['rectángulo', 'triángulo', 'círculo'];
    const shape = difficulty <= 3 ? pick(shapes.slice(0, 2)) : pick(shapes);
    let question, answer, hint;

    switch (shape) {
      case 'rectángulo': {
        const w = randInt(2, 5 + difficulty * 3);
        const h = randInt(2, 5 + difficulty * 3);
        answer = w * h;
        question = `Área de un rectángulo de ${w} × ${h}`;
        hint = `Área = base × altura`;
        break;
      }
      case 'triángulo': {
        const base = randInt(2, 5 + difficulty * 3);
        const height = randInt(2, 5 + difficulty * 3);
        answer = round2((base * height) / 2);
        question = `Área de un triángulo con base ${base} y altura ${height}`;
        hint = `Área = (base × altura) / 2`;
        break;
      }
      case 'círculo': {
        const r = randInt(1, 3 + difficulty);
        answer = round2(Math.PI * r * r);
        question = `Área de un círculo con radio ${r} (redondea a 2 decimales)`;
        hint = `Área = π × r²`;
        break;
      }
    }

    return { question, answer, hint, inputType: 'decimal' };
  },

  percentages(difficulty) {
    const base = randInt(10, 50 + difficulty * 20);
    const pct = pick([5, 10, 15, 20, 25, 30, 40, 50, 75, 100].slice(0, 3 + difficulty));
    const answer = round2((base * pct) / 100);
    return {
      question: `¿Cuánto es el ${pct}% de ${base}?`,
      answer,
      hint: `Multiplica ${base} × ${pct} / 100`,
      inputType: 'decimal',
    };
  },

  powers(difficulty) {
    const base = randInt(2, 3 + Math.min(difficulty, 5));
    const exp = randInt(2, 2 + Math.min(difficulty, 4));
    const answer = Math.pow(base, exp);
    return {
      question: `¿Cuánto es ${base}^${exp}?`,
      answer,
      hint: `Multiplica ${base} por sí mismo ${exp} veces`,
    };
  },

  equations(difficulty) {
    const x = randInt(-10, 10 + difficulty * 2);
    const a = randInt(1, 2 + difficulty);
    const b = randInt(-10, 10);
    const c = randInt(1, 2 + difficulty);
    const d = a * x + b - c * x;
    const question = `Resuelve: ${a}x + ${b} = ${c}x + ${d + c * x - a * x + a * x}`;
    // Simplified: ax + b = cx + d => x(a-c) = d - b => x = (d-b)/(a-c)
    // Let's make it cleaner:
    const rhs = a * x + b;
    const secondCoeff = randInt(1, Math.max(1, a - 1));
    const constant = rhs - secondCoeff * x;
    return {
      question: `Resuelve: ${a}x + ${b} = ${secondCoeff}x + ${constant}`,
      answer: x,
      hint: `Agrupa las x a un lado: (${a} - ${secondCoeff})x = ${constant} - ${b}`,
    };
  },

  statistics(difficulty) {
    const count = 3 + Math.min(difficulty, 5);
    const nums = Array.from({ length: count }, () => randInt(1, 10 + difficulty * 5));
    const sum = nums.reduce((a, b) => a + b, 0);
    const answer = round2(sum / count);
    return {
      question: `¿Cuál es el promedio de: ${nums.join(', ')}?`,
      answer,
      hint: `Suma todos los números y divide entre ${count}`,
      inputType: 'decimal',
    };
  },
};

export function generateExercise(branch, difficulty = 1) {
  const clampedDifficulty = Math.max(1, Math.min(10, difficulty));
  const gen = generators[branch];
  if (!gen) throw new Error(`Unknown branch: ${branch}`);

  const exercise = gen(clampedDifficulty);
  return {
    id: `${branch}-${Date.now()}-${randInt(0, 9999)}`,
    branch,
    difficulty: clampedDifficulty,
    timestamp: Date.now(),
    inputType: exercise.inputType || 'integer',
    ...exercise,
  };
}

export function checkAnswer(exercise, userAnswer) {
  const parsed = parseFloat(userAnswer);
  if (isNaN(parsed)) return false;

  if (exercise.inputType === 'decimal') {
    return Math.abs(parsed - exercise.answer) < 0.01;
  }
  return parsed === exercise.answer;
}

export { BRANCHES };
