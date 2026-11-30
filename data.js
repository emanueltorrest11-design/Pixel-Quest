const WEAPONS = [
  { id: 'wood_dagger', name: 'Daga de Madera', atk: 0, icon: '🗡️' },
  { id: 'iron_sword', name: 'Espada de Hierro', atk: 2, icon: '⚔️' },
  { id: 'quartz_spear', name: 'Lanza de Cuarzo', atk: 3, icon: '🔱' },
  { id: 'swamp_halberd', name: 'Alabarda del Pantano', atk: 4, icon: '🪓' },
  { id: 'obsidian_hammer', name: 'Martillo de Obsidiana', atk: 5, icon: '🔨' },
  { id: 'coral_trident', name: 'Tridente de Coral', atk: 6, icon: '🔱' },
  { id: 'temple_mace', name: 'Maza del Templo', atk: 7, icon: '🏏' },
  { id: 'glacial_axe', name: 'Hacha Glacial', atk: 8, icon: '🪓' },
  { id: 'clockwork_saber', name: 'Sable de Engranaje', atk: 9, icon: '⚔️' },
  { id: 'eclipse_staff', name: 'Báculo del Eclipse', atk: 10, icon: '🪄' },
  { id: 'celestial_greatsword', name: 'Mandoble Celestial', atk: 12, icon: '🗡️' }
];

const SHOP_ITEMS = [
  {
    id: 'potion',
    name: '🧪 Poción de Vida',
    desc: 'Úsala en combate para recuperar 10 ❤️ de Vida (máx. 5 en mochila).',
    price: 15
  },
  {
    id: 'heal_full',
    name: '🍖 Banquete de Posada',
    desc: 'Restaura toda tu Vida al máximo de inmediato.',
    price: 12
  },
  {
    id: 'atk_up',
    name: '⚔️ Temple de Acero (+1 ATQ)',
    desc: 'Aumenta permanentemente tu Ataque base en +1.',
    price: 35
  },
  {
    id: 'def_up',
    name: '🛡️ Escudo Reforzado (+1 DEF)',
    desc: 'Reduce en +1 el daño recibido de todas las bestias.',
    price: 35
  },
  {
    id: 'hp_up',
    name: '❤️ Amuleto Vital (+3 Vida Máx)',
    desc: 'Aumenta tu Vida máxima en +3 y te cura +3.',
    price: 30
  }
];

const chars = [
  {
    name: 'Ari, la exploradora',
    shortName: 'Ari',
    icon: '🧝',
    skill: '2.ª pista gratis en altares + 25% de golpe crítico (+2 ATQ) en combate.'
  },
  {
    name: 'Bruno, el guardián',
    shortName: 'Bruno',
    icon: '🛡️',
    skill: 'Protege tu primer error en altares + recibe +1 DEF adicional en combate.'
  },
  {
    name: 'Kira, la inventora',
    shortName: 'Kira',
    icon: '🧑‍🔬',
    skill: 'Sin penalización por pistas + al defender recupera +2 ❤️ extra en combate.'
  },
  {
    name: 'Nox, el viajero',
    shortName: 'Nox',
    icon: '🧙',
    skill: '+10s para el bonus rápido + golpe arcano (+1 ATQ) en cada ataque.'
  }
];

const islands = [
  {
    name: 'Isla Brisa',
    biome: 'Bosque de Aldea',
    icon: '🧩',
    color: '#4e9b62',
    lore: 'Un reino boscoso asediado por lobos y jabalíes. Derrota a las bestias para abrir la empalizada y responde a los minijefes.',
    tabletTip: 'Tablilla del bosque: «Si hoy tengo el triple de años que el brote, la diferencia entre nuestras edades nunca cambia.»',
    houseInfo: [
      'Posada del Roble:\n«Los lobos cerraron la empalizada del este. Derrótalos para despejar el sendero hacia el puente.»',
      'Cabaña del Leñador:\n«Los minijefes valoran el ingenio medieval: si aciertas sus acertijos te darán oro y acero.»'
    ],
    npcInfo: [
      { name: 'Aldeano Aldric', icon: '👨‍🌾', text: '«¡Caballero! Dos bestias rondan el claro oeste. Derrótalas para abrir la barrera del bosque.»' }
    ],
    animals: [
      { icon: '🦌', name: 'Ciervo real', text: 'El ciervo te observa pacíficamente desde la espesura.' },
      { icon: '🦉', name: 'Lechuza parda', text: 'Ulula suavemente sobre un roble antiguo.' }
    ],
    beasts: [
      { icon: '🐺', name: 'Lobo del Bosque', hp: 5, atk: 2, coins: 15 },
      { icon: '🐗', name: 'Jabalí Salvaje', hp: 6, atk: 2, coins: 18 },
      { icon: '🦊', name: 'Zorro Sombrío', hp: 7, atk: 3, coins: 22 }
    ],
    minibosses: [
      {
        name: 'Sir Cedric, el Centinela',
        icon: '🛡️',
        prompt: '«¡Alto, viajero! Para cruzar mi puente dime:\nTengo capa de hierro pero no siento frío; protejo al rey sin mover un pie. ¿Qué soy?»',
        choices: ['Un escudo', 'Un caballo', 'Una antorcha'],
        answer: 'Un escudo',
        reward: { coins: 25, weaponId: 'iron_sword', text: '«¡Justo! Toma esta Espada de Hierro (+2 ATQ) y 25 monedas de oro.»' }
      },
      {
        name: 'Ent Anciano del Roble',
        icon: '🌳',
        prompt: '«Solo pasará al Altar quien sepa:\nCuanto más quitas de un foso medieval, ¿qué ocurre con su tamaño?»',
        choices: ['Se vuelve más pequeño', 'Se vuelve más grande', 'Desaparece'],
        answer: 'Se vuelve más grande',
        reward: { coins: 30, stat: { hp: 3 }, text: '«Sabia respuesta. Recibe +3 ❤️ Vida Máxima y 30 monedas.»' }
      }
    ],
    question: 'En las ruinas lees:\n«Tengo el triple de años que el árbol joven, pero hace 4 años tenía el quíntuple.\n¿Cuántos años tengo ahora?»',
    mode: 'text',
    answers: ['24', '24 AÑOS', 'VEINTICUATRO'],
    hint: 'Si el árbol tiene X años hoy, tú tienes 3X. Hace 4 años tenían (X - 4) y (3X - 4).',
    extraHint: 'Resuelve 3X - 4 = 5(X - 4): el árbol tiene 8 años, así que tú tienes 3 × 8.',
    theme: {
      floor: '#2d5a3c', floorAlt: '#274f35', path: '#947e5c',
      wall: '#5d6670', wallTop: '#828e99', hazard: '#255c78', hazardAlt: '#327696',
      houseRoof: '#a64d38', houseWall: '#d9c5a0', propType: 'tree', ambient: 'leaves', accent: '#6ef0bd'
    },
    map: [
      '########################',
      '#T.H....#..T..#...H...T#',
      '#..,..M.#..A..#..M..C..#',
      '#..,,,..#..,,,#..,,,...#',
      '#..N,,..#~~,,,#~~..#####',
      '#..,,,..#~~,,,#~~..#...#',
      '#E,S,,M.Z,,,A,B,,,.B,P,#',
      '#..,,,..#~~,,,#~~..#...#',
      '#..A.,..#~~,,,#~~..#####',
      '#..,,,..#..,,,#..,,,...#',
      '#T......#..T..#..A..T..#',
      '#...T...#.....#........#',
      '#.......#..T..#..T.....#',
      '#TT.....#.....#......TT#',
      '########################'
    ]
  },
  {
    name: 'Isla Prisma',
    biome: 'Cavernas de Cuarzo',
    icon: '🔷',
    color: '#8c7ac0',
    lore: 'Minas subterráneas custodiadas por gólems y murciélagos de cristal. Despeja la barrera y vence los acertijos de los guardianes.',
    tabletTip: 'Tablilla de cuarzo: «Observa cuánto aumenta la energía entre cada cristal consecutivo.»',
    houseInfo: [
      'Forja Subterránea:\n«Los gólems de cuarzo protegen la compuerta. Mejora tu arma o usa pociones si te hieren.»'
    ],
    npcInfo: [
      { name: 'Orin, el maestre minero', icon: '⛏️', text: '«Dos criaturas bloquean el sello de cristal. Derrótalas para avanzar hacia los dos minijefes.»' }
    ],
    animals: [
      { icon: '🐭', name: 'Topo minero', text: 'Excava pequeñas gemas brillantes en la roca.' },
      { icon: '🐢', name: 'Tortuga de piedra', text: 'Su caparazón refleja destellos violetas.' }
    ],
    beasts: [
      { icon: '🦇', name: 'Murciélago Cristalino', hp: 7, atk: 3, coins: 20 },
      { icon: '🗿', name: 'Gólem de Cuarzo', hp: 9, atk: 3, coins: 25 },
      { icon: '🦎', name: 'Basilisco Pálido', hp: 9, atk: 4, coins: 28 }
    ],
    minibosses: [
      {
        name: 'Vespera, Dama del Cristal',
        icon: '💎',
        prompt: '«Brillo en la oscuridad, corto como espada si me parten y no tengo vida.\nSi un espejo me refleja dos veces, ¿qué sigo siendo?»',
        choices: ['Un eco', 'Un cristal', 'Una sombra'],
        answer: 'Un cristal',
        reward: { coins: 30, weaponId: 'quartz_spear', text: '«¡Excelente! Emppuña esta Lanza de Cuarzo (+3 ATQ) y 30 monedas.»' }
      },
      {
        name: 'Señor de las Profundidades',
        icon: '👹',
        prompt: '«Responde o no cruzarás:\nEntras a una gruta oscura con un fósforo. Hay una vela, una antorcha y una fogata. ¿Qué enciendes primero?»',
        choices: ['La antorcha', 'El fósforo', 'La fogata'],
        answer: 'El fósforo',
        reward: { coins: 35, stat: { atk: 1 }, text: '«¡Astuto! Ganas +1 ⚔️ Ataque permanente y 35 monedas.»' }
      }
    ],
    question: 'Los cristales pulsan con una secuencia energética:\n3, 5, 9, 17, 33, __\n¿Qué número completa el patrón?',
    mode: 'text',
    answers: ['65', 'SESENTA Y CINCO'],
    hint: 'Calcula la diferencia entre cada par de números consecutivos.',
    extraHint: 'Las diferencias se duplican (+2, +4, +8, +16...): suma 32 al 33.',
    theme: {
      floor: '#1f1c38', floorAlt: '#262244', path: '#544a82',
      wall: '#3a345c', wallTop: '#5c5491', hazard: '#133a5c', hazardAlt: '#1e5887',
      houseRoof: '#5270b8', houseWall: '#9aa8cc', propType: 'crystal', ambient: 'sparkles', accent: '#78e3ff'
    },
    map: [
      '########################',
      '#T.H....#..T..#...C...T#',
      '#..,..M.#..A..#..M.....#',
      '#..,,,..#..,,,#..,,,...#',
      '#..N,,..#~~,,,#~~..#####',
      '#..,,,..#~~,,,#~~..#...#',
      '#E,S,,M.Z,,,A,B,,,.B,P,#',
      '#..,,,..#~~,,,#~~..#...#',
      '#..A.,..#~~,,,#~~..#####',
      '#..,,,..#..,,,#..,,,...#',
      '#T......#..T..#..A..T..#',
      '#...T...#.....#........#',
      '#.......#..T..#..T.....#',
      '#TT.....#.....#......TT#',
      '########################'
    ]
  },
  {
    name: 'Isla Nébula',
    biome: 'Pantano Embrujado',
    icon: '🌙',
    color: '#6b9c8c',
    lore: 'Pasarelas entre ciénagas y brujas del pantano. Vence a las criaturas anfibias y descifra los enigmas de la niebla.',
    tabletTip: 'Tablilla del pantano: «Para descifrar, retrocede exactamente 2 letras en el abecedario por cada símbolo.»',
    houseInfo: [
      'Palafito de la Bruja:\n«Si vas con poca vida, compra pociones en la Forja antes de enfrentar a las hidras.»'
    ],
    npcInfo: [
      { name: 'Sira, la herbolaria', icon: '🧙‍♀️', text: '«Las criaturas del pantano bloquean el sello verde. Derrótalas y ten cuidado con los minijefes.»' }
    ],
    animals: [
      { icon: '🦆', name: 'Pato del juncal', text: 'Chapotea tranquilo entre las pasarelas.' },
      { icon: '🦋', name: 'Polilla lunar', text: 'Sus alas dejan polvo plateado.' }
    ],
    beasts: [
      { icon: '🐸', name: 'Sapo Gigante', hp: 9, atk: 3, coins: 22 },
      { icon: '🐊', name: 'Caimán de Ciénaga', hp: 10, atk: 4, coins: 26 },
      { icon: '🐍', name: 'Sierpe Espectral', hp: 11, atk: 4, coins: 30 }
    ],
    minibosses: [
      {
        name: 'Morvath, el Barquero',
        icon: '⛵',
        prompt: '«Mi barca solo soporta a uno a la vez. Si un caballero lleva un zorro, una cabra y un saco de col, ¿a quién cruza PRIMERO?»',
        choices: ['Al zorro', 'A la cabra', 'Al saco de col'],
        answer: 'A la cabra',
        reward: { coins: 35, weaponId: 'swamp_halberd', text: '«¡Correcto! Así el zorro no come a la cabra. Toma esta Alabarda (+4 ATQ) y 35 monedas.»' }
      },
      {
        name: 'Bruja de los Sauces',
        icon: '🧛‍♀️',
        prompt: '«Dime, mortal:\nCuanto más seca está la noche, más me mojo al trabajar. ¿Qué soy?»',
        choices: ['Una toalla', 'Una nube', 'Una esponja'],
        answer: 'Una toalla',
        reward: { coins: 40, stat: { def: 1 }, text: '«¡Cierto! Toma +1 🛡️ Defensa permanente y 40 monedas.»' }
      }
    ],
    question: 'Una tablilla está cifrada desplazando cada letra 2 posiciones adelante (ej. A→C, F→H).\nDescifra la palabra clave:\nH C T Q',
    mode: 'text',
    answers: ['FARO', 'EL FARO'],
    hint: 'Retrocede 2 posiciones por cada letra: H − 2 = F, C − 2 = A...',
    extraHint: 'Es una torre luminosa costera de 4 letras que empieza por F y termina en O.',
    theme: {
      floor: '#17302c', floorAlt: '#1c3a35', path: '#755a3f',
      wall: '#2c4a3e', wallTop: '#416e5c', hazard: '#12403f', hazardAlt: '#1e635f',
      houseRoof: '#467a5c', houseWall: '#a38968', propType: 'mushroom', ambient: 'fireflies', accent: '#82ff9e'
    },
    map: [
      '########################',
      '#~~H~~~~#~~T~~#~~~H~~~T#',
      '#..,..M.#..A..#..M..C..#',
      '#..,,,..#..,,,#..,,,...#',
      '#..N,,..#~~,,,#~~..#####',
      '#..,,,..#~~,,,#~~..#...#',
      '#E,S,,M.Z,,,A,B,,,.B,P,#',
      '#..,,,..#~~,,,#~~..#...#',
      '#..A.,..#~~,,,#~~..#####',
      '#..,,,..#..,,,#..,,,...#',
      '#~~.....#..T..#..A..~~.#',
      '#~~~T~~~#~~~~~#~~~~~~~~#',
      '#~~~~~~~#~~~~~#~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~~~~~#',
      '########################'
    ]
  },
  {
    name: 'Isla Volcán',
    biome: 'Ciudadela de Lava',
    icon: '🔥',
    color: '#c16e48',
    lore: 'Ríos de magma rodean la forja de los dragones menores. Derrota a las bestias ígneas y supera a los señores de ceniza.',
    tabletTip: 'Tablilla de obsidiana: «Prueba qué ocurre con las tres frases si la gema estuviera en cada cofre por turno.»',
    houseInfo: [
      'Armería del Cráter:\n«Las salamandras y dracos golpean fuerte. ¡Asegúrate de tener buena Defensa!»'
    ],
    npcInfo: [
      { name: 'Kael, el herrero', icon: '🧑‍🔧', text: '«Solo tras derrotar a las bestias de fuego del oeste se abrirá el puente de obsidiana.»' }
    ],
    animals: [
      { icon: '🦅', name: 'Halcón de ceniza', text: 'Planea sobre las corrientes térmicas del volcán.' },
      { icon: '🐐', name: 'Cabra de basalto', text: 'Escala las rocas ardientes con equilibrio perfecto.' }
    ],
    beasts: [
      { icon: '🦎', name: 'Salamandra Ígnea', hp: 11, atk: 4, coins: 28 },
      { icon: '🐉', name: 'Cría de Draco', hp: 13, atk: 5, coins: 34 },
      { icon: '🦂', name: 'Escorpión de Magma', hp: 14, atk: 5, coins: 36 }
    ],
    minibosses: [
      {
        name: 'Ignis, Comandante Ígneo',
        icon: '👹',
        prompt: '«¡Prueba del fuego! Si un bloque de hielo tarda 6 minutos en derretirse junto a mi fragua, ¿cuántos minutos tardarán 3 bloques iguales juntos?»',
        choices: ['18 minutos', '6 minutos', '2 minutos'],
        answer: '6 minutos',
        reward: { coins: 40, weaponId: 'obsidian_hammer', text: '«¡Digno guerrero! Toma el Martillo de Obsidiana (+5 ATQ) y 40 monedas.»' }
      },
      {
        name: 'Fénix de Ceniza',
        icon: '🐦‍🔥',
        prompt: '«Si me alimentas, vivo; si me das agua, muero. ¿Qué soy?»',
        choices: ['El viento', 'El fuego', 'La tierra'],
        answer: 'El fuego',
        reward: { coins: 45, stat: { potions: 2 }, text: '«¡Bien respondido! Recibe 🧪 2 Pociones de Vida y 45 monedas.»' }
      }
    ],
    question: 'Tres cofres guardan la gema. SOLO UNO dice la verdad:\n• Cofre Rojo: «La gema está aquí».\n• Cofre Azul: «La gema NO está en el Rojo».\n• Cofre Verde: «La gema NO está aquí».\n¿Dónde está la gema?',
    mode: 'choice',
    choices: ['Cofre Rojo', 'Cofre Azul', 'Cofre Verde'],
    answers: ['COFRE VERDE', 'VERDE'],
    hint: 'Si estuviera en el Rojo o en el Azul, habría dos cofres diciendo la verdad.',
    extraHint: 'Si está en el Verde: Rojo miente, Verde miente y solo el Azul dice la verdad.',
    theme: {
      floor: '#2b2022', floorAlt: '#36272a', path: '#6b5559',
      wall: '#4a2b2b', wallTop: '#6e3d3d', hazard: '#d9481c', hazardAlt: '#ff962e',
      houseRoof: '#8a3224', houseWall: '#5c4b4e', propType: 'rock', ambient: 'embers', accent: '#ff9642'
    },
    map: [
      '########################',
      '#~~H~~~~#~~T~~#~~~C~~~T#',
      '#..,..M.#..A..#..M.....#',
      '#..,,,..#..,,,#..,,,...#',
      '#..N,,..#~~,,,#~~..#####',
      '#..,,,..#~~,,,#~~..#...#',
      '#E,S,,M.Z,,,A,B,,,.B,P,#',
      '#..,,,..#~~,,,#~~..#...#',
      '#..A.,..#~~,,,#~~..#####',
      '#..,,,..#..,,,#..,,,...#',
      '#~~.....#..T..#..A..~~.#',
      '#~~~T~~~#~~~~~#~~~~~~~~#',
      '#~~~~~~~#~~~~~#~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~~~~~#',
      '########################'
    ]
  },
  {
    name: 'Isla Coral',
    biome: 'Reino Sumergido',
    icon: '🐚',
    color: '#4e9b62',
    lore: 'Monstruos marinos patrullan el arrecife real. Ábrete paso con tu acero y vence a los señores de las mareas.',
    tabletTip: 'Tablilla marina: «Coloca primero la corriente más débil mencionada en todas las comparaciones.»',
    houseInfo: [
      'Torre de Conchas:\n«Los tritones custodian los puentes hacia el altar. Responde con precisión.»'
    ],
    npcInfo: [
      { name: 'Marina, la sirena guía', icon: '🧜‍♀️', text: '«Cangrejos gigantes y serpientes marinas vigilan el paso oeste. ¡Derrótalos!»' }
    ],
    animals: [
      { icon: '🐢', name: 'Tortuga marina', text: 'Nada despacio pero segura por los bancos de arena.' },
      { icon: '🐠', name: 'Pez dorado', text: 'Revolotea en círculos alrededor de los corales.' }
    ],
    beasts: [
      { icon: '🦀', name: 'Cangrejo Acorazado', hp: 13, atk: 5, coins: 32 },
      { icon: '🐙', name: 'Kraken Menor', hp: 15, atk: 5, coins: 38 },
      { icon: '🦈', name: 'Tiburón de Arrecife', hp: 16, atk: 6, coins: 42 }
    ],
    minibosses: [
      {
        name: 'Tritón Nerio',
        icon: '🔱',
        prompt: '«¿Qué cosa corre todo el día sin tener pies, murmura sin tener boca y tiene lecho pero nunca duerme?»',
        choices: ['Un río', 'El viento', 'Un barco'],
        answer: 'Un río',
        reward: { coins: 45, weaponId: 'coral_trident', text: '«¡Verdad pura! Recibe el Tridente de Coral (+6 ATQ) y 45 monedas.»' }
      },
      {
        name: 'Reina de las Perlas',
        icon: '🦪',
        prompt: '«Un barco pirata tiene una escalera de cuerda con 6 peldaños sumergida hasta la mitad. Si la marea sube 2 peldaños, ¿cuántos peldaños quedan bajo el agua?»',
        choices: ['5 peldaños', '3 peldaños', '6 peldaños'],
        answer: '3 peldaños',
        reward: { coins: 50, stat: { hp: 3 }, text: '«¡El barco flota con la marea! Ganas +3 ❤️ Vida Máxima y 50 monedas.»' }
      }
    ],
    question: 'Ordena las corrientes de MENOR a MAYOR fuerza:\n• Perla es más fuerte que Bruma, pero más débil que Abisal.\n• Céfiro es más fuerte que Abisal.\n• Marea es más débil que Bruma.',
    mode: 'sequence',
    choices: ['Abisal', 'Marea', 'Céfiro', 'Bruma', 'Perla'],
    answers: ['MAREA|BRUMA|PERLA|ABISAL|CEFIRO'],
    hint: 'Compara los pares: Marea < Bruma < Perla < Abisal < Céfiro.',
    extraHint: 'Empieza por Marea y termina por Céfiro (Bruma va segunda).',
    theme: {
      floor: '#205268', floorAlt: '#26617a', path: '#c4ab76',
      wall: '#1d4254', wallTop: '#2b637d', hazard: '#0f2b3d', hazardAlt: '#163f59',
      houseRoof: '#d96b90', houseWall: '#f0dec0', propType: 'coral', ambient: 'bubbles', accent: '#ff8fb8'
    },
    map: [
      '########################',
      '#~~H~~~~#~~T~~#~~~C~~~T#',
      '#..,..M.#..A..#..M.....#',
      '#..,,,..#..,,,#..,,,...#',
      '#..N,,..#~~,,,#~~..#####',
      '#..,,,..#~~,,,#~~..#...#',
      '#E,S,,M.Z,,,A,B,,,.B,P,#',
      '#..,,,..#~~,,,#~~..#...#',
      '#..A.,..#~~,,,#~~..#####',
      '#..,,,..#..,,,#..,,,...#',
      '#~~.....#..T..#..A..~~.#',
      '#~~~T~~~#~~~~~#~~~~~~~~#',
      '#~~~~~~~#~~~~~#~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~~~~~#',
      '########################'
    ]
  },
  {
    name: 'Isla Tótem',
    biome: 'Templo del Sol Antiguo',
    icon: '🗿',
    color: '#8c7ac0',
    lore: 'Desde este reino en adelante, **3 minijefes** custodian cada cámara del templo. Derrota primero a las bestias guardianas.',
    tabletTip: 'Tablilla del templo: «Recuerda la jerarquía de operaciones: se multiplica antes de sumar.»',
    houseInfo: [
      'Capilla Dorada:\n«Aquí aguardan tres minijefes sucesivos antes del altar. Equípate bien en la Forja.»'
    ],
    npcInfo: [
      { name: 'Tarek, el cronista', icon: '🧔', text: '«Tres pruebas de sabiduría y bestias del desierto te esperan camino al altar.»' }
    ],
    animals: [
      { icon: '🐪', name: 'Camello real', text: 'Descansa imperturbable junto a las columnas.' },
      { icon: '🐒', name: 'Mono del templo', text: 'Hace reverencias al verte pasar.' }
    ],
    beasts: [
      { icon: '🦂', name: 'Escorpión Dorado', hp: 15, atk: 6, coins: 38 },
      { icon: '🐍', name: 'Cobra Guardiana', hp: 16, atk: 6, coins: 42 },
      { icon: '🦁', name: 'Esfinge Menor', hp: 18, atk: 7, coins: 48 }
    ],
    minibosses: [
      {
        name: 'Sacerdote Anub',
        icon: '🏺',
        prompt: '«Tres hermanos comparten una sala: si cada uno tiene 2 hermanas, ¿cuántos hijos son en total?»',
        choices: ['9 hijos', '5 hijos', '6 hijos'],
        answer: '5 hijos',
        reward: { coins: 45, weaponId: 'temple_mace', text: '«¡Exacto! Las 2 hermanas son comunes. Toma la Maza del Templo (+7 ATQ) y 45 monedas.»' }
      },
      {
        name: 'Centurión de Arenisca',
        icon: '🗿',
        prompt: '«¿Qué número dividido entre su mitad da siempre el mismo resultado sin importar qué número sea?»',
        choices: ['El 1', 'El 2', 'El 0'],
        answer: 'El 2',
        reward: { coins: 50, stat: { atk: 1 }, text: '«¡Cualquier número entre su mitad da 2! Ganas +1 ⚔️ Ataque y 50 monedas.»' }
      },
      {
        name: 'Gran Esfinge',
        icon: '🦁',
        prompt: '«El enigma clásico: ¿Qué ser camina en 4 patas al alba, en 2 al mediodía y en 3 al anochecer?»',
        choices: ['El león', 'El ser humano', 'El águila'],
        answer: 'El ser humano',
        reward: { coins: 55, stat: { def: 1 }, text: '«¡Verdadero sabio! Ganas +1 🛡️ Defensa y 55 monedas.»' }
      }
    ],
    question: 'Los tótems representan enteros positivos:\n🗿 + 🗿 + 🗿 = 24\n🗿 × 🔥 − 🔥 = 21\n🔥 + 💎 × 💎 = 19\n¿Cuánto vale: 🗿 + 🔥 × 💎 ?',
    mode: 'text',
    answers: ['20', 'VEINTE'],
    hint: 'Calcula cada símbolo en orden: 🗿 = 8, luego 7 × 🔥 = 21, luego 💎² = 16.',
    extraHint: 'Sustituye 🗿=8, 🔥=3, 💎=4 en 8 + (3 × 4).',
    theme: {
      floor: '#4d3d2c', floorAlt: '#594633', path: '#ad8949',
      wall: '#6e573e', wallTop: '#8f7252', hazard: '#261c14', hazardAlt: '#3b2b1e',
      houseRoof: '#b88c3b', houseWall: '#d6ba89', propType: 'totem', ambient: 'embers', accent: '#ffd166'
    },
    map: [
      '########################',
      '#T.H....#..T..#...#...T#',
      '#..,..M.#..A..#.C.#.M..#',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#..N,,..#~~,,,#~,~#..###',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#E,S,,M.Z,,,A,B,,,B,,BP#',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#..A.,..#~~,,,#~,~#..###',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#T......#..T..#.A.#.T..#',
      '#...T...#.....#...#....#',
      '#.......#..T..#...#..T.#',
      '#TT.....#.....#...#...T#',
      '########################'
    ]
  },
  {
    name: 'Isla Aurora',
    biome: 'Bastión Glacial',
    icon: '❄️',
    color: '#6b9c8c',
    lore: 'Lobos árticos y yetis custodian la fortaleza del norte. Tres guardianes del hielo pondrán a prueba tu lógica.',
    tabletTip: 'Tablilla glacial: «Descarta primero los dígitos de 7 3 8; ninguno de ellos pertenece al código.»',
    houseInfo: [
      'Fortín del Norte:\n«El frío no perdona: mejora tu Vida Máxima antes de adentrarte en la tormenta.»'
    ],
    npcInfo: [
      { name: 'Freya, la escudera', icon: '🧗‍♀️', text: '«Tres minijefes vigilan los tres puentes del bastión helado. ¡Buena suerte!»' }
    ],
    animals: [
      { icon: '🐧', name: 'Pingüino real', text: 'Camina con porte noble sobre la nieve.' },
      { icon: '🦭', name: 'Foca blanca', text: 'Descansa junto al estanque congelado.' }
    ],
    beasts: [
      { icon: '🐺', name: 'Lobo de Escarcha', hp: 17, atk: 6, coins: 42 },
      { icon: '🐻‍❄️', name: 'Oso Polar Salvaje', hp: 19, atk: 7, coins: 46 },
      { icon: '🧌', name: 'Yeti del Paso', hp: 21, atk: 7, coins: 52 }
    ],
    minibosses: [
      {
        name: 'Jarl Hielo',
        icon: '🪓',
        prompt: '«Si un reloj de torre medieval da 6 campanadas en 5 segundos, ¿cuántos segundos tarda en dar 12 campanadas?»',
        choices: ['10 segundos', '11 segundos', '12 segundos'],
        answer: '11 segundos',
        reward: { coins: 50, weaponId: 'glacial_axe', text: '«¡Bien contado! Hay 5 intervalos para 6 campanadas y 11 para 12. Toma el Hacha Glacial (+8 ATQ) y 50 monedas.»' }
      },
      {
        name: 'Valquiria Astral',
        icon: '⚔️',
        prompt: '«¿Qué pesa más en una balanza de hierro: un quintal de espadas o un quintal de plumas de cisne?»',
        choices: ['Las espadas', 'Pesan lo mismo', 'Las plumas'],
        answer: 'Pesan lo mismo',
        reward: { coins: 55, stat: { hp: 3 }, text: '«¡Exacto, ambos pesan un quintal! Ganas +3 ❤️ Vida Máxima y 55 monedas.»' }
      },
      {
        name: 'Espíritu de la Aurora',
        icon: '❄️',
        prompt: '«Sin alas vuelo, sin ojos lloro; donde paso oscurezco el sol. ¿Qué soy?»',
        choices: ['Una nube', 'La nieve', 'El eco'],
        answer: 'Una nube',
        reward: { coins: 60, stat: { atk: 1 }, text: '«¡Brillante! Ganas +1 ⚔️ Ataque y 60 monedas.»' }
      }
    ],
    question: 'Descifra el código de 3 cifras:\n• 4 8 2 → 1 dígito correcto y en su lugar.\n• 4 1 6 → 1 dígito correcto, lugar equivocado.\n• 2 6 9 → 2 dígitos correctos, ambos en lugar equivocado.\n• 7 3 8 → Ningún dígito correcto.\n• 7 8 0 → 1 dígito correcto, lugar equivocado.',
    mode: 'text',
    answers: ['602', '6 0 2'],
    hint: 'Como 7, 3 y 8 no están, del último dato sabemos que el 0 está (y no va al final). Y el 4 no puede estar en el código.',
    extraHint: 'El 2 va al final (_ _ 2), el 6 está al principio (6 _ 2) y el 0 va en medio.',
    theme: {
      floor: '#cfdceb', floorAlt: '#bccfe3', path: '#7aa9cc',
      wall: '#4d6f8a', wallTop: '#7198b8', hazard: '#274f6e', hazardAlt: '#3b739c',
      houseRoof: '#407899', houseWall: '#e6eff7', propType: 'pine', ambient: 'snow', accent: '#9cf6ff'
    },
    map: [
      '########################',
      '#T.H....#..T..#...#...T#',
      '#..,..M.#..A..#.C.#.M..#',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#..N,,..#~~,,,#~,~#..###',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#E,S,,M.Z,,,A,B,,,B,,BP#',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#..A.,..#~~,,,#~,~#..###',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#T......#..T..#.A.#.T..#',
      '#...T...#.....#...#....#',
      '#.......#..T..#...#..T.#',
      '#TT.....#.....#...#...T#',
      '########################'
    ]
  },
  {
    name: 'Isla Mecánica',
    biome: 'Ciudadela de Latón',
    icon: '⚙️',
    color: '#c16e48',
    lore: 'Autómatas descontrolados y tres maestros relojeros custodian la ciudadela de vapor.',
    tabletTip: 'Tablilla de latón: «En engranajes encadenados, el total de dientes que pasan por cada rueda es exactamente el mismo.»',
    houseInfo: [
      'Taller del Relojero:\n«Los gólems mecánicos tienen armadura dura. Un arma nueva del primer minijefe te ayudará mucho.»'
    ],
    npcInfo: [
      { name: 'Bram, el maestro armero', icon: '👨‍🏭', text: '«Destruye a los autómatas del sector oeste para desbloquear el corazón de la fábrica.»' }
    ],
    animals: [
      { icon: '🐭', name: 'Ratón de cuerda', text: 'Corre en línea recta dando vueltas a su llave.' },
      { icon: '🐦', name: 'Pájaro de latón', text: 'Canta un acorde metálico cada hora.' }
    ],
    beasts: [
      { icon: '🤖', name: 'Centinela de Hierro', hp: 19, atk: 7, coins: 46 },
      { icon: '🕷️', name: 'Araña Mecánica', hp: 20, atk: 8, coins: 50 },
      { icon: '🦾', name: 'Gólem de Vapor', hp: 23, atk: 8, coins: 56 }
    ],
    minibosses: [
      {
        name: 'Maestro Cronos',
        icon: '🕰️',
        prompt: '«Un caracol sube un muro de 10 m: avanza 3 m de día y resbala 2 m de noche. ¿En cuántos días llega arriba?»',
        choices: ['10 días', '8 días', '9 días'],
        answer: '8 días',
        reward: { coins: 55, weaponId: 'clockwork_saber', text: '«¡El día 8 alcanza la cima sin volver a resbalar! Toma el Sable de Engranaje (+9 ATQ) y 55 monedas.»' }
      },
      {
        name: 'Autómata Alfa',
        icon: '🤖',
        prompt: '«Si 5 máquinas tardan 5 minutos en forjar 5 dagas, ¿cuántos minutos tardarán 100 máquinas en forjar 100 dagas?»',
        choices: ['100 minutos', '5 minutos', '20 minutos'],
        answer: '5 minutos',
        reward: { coins: 60, stat: { def: 1 }, text: '«¡Trabajan en paralelo! Ganas +1 🛡️ Defensa y 60 monedas.»' }
      },
      {
        name: 'Arquitecto de Bronce',
        icon: '⚙️',
        prompt: '«Tengo agujas pero no coso, tengo números pero no cuento monedas. ¿Qué soy?»',
        choices: ['Una brújula', 'Un reloj', 'Un ábaco'],
        answer: 'Un reloj',
        reward: { coins: 65, stat: { potions: 2 }, text: '«¡Correcto! Recibe 🧪 2 Pociones y 65 monedas.»' }
      }
    ],
    question: 'Tres engranajes engranan en cadena:\n• A (12 dientes) mueve a B (24 dientes).\n• B mueve a C (8 dientes).\nSi A da 6 vueltas completas, ¿cuántas vueltas da C?',
    mode: 'text',
    answers: ['9', 'NUEVE', '9 VUELTAS'],
    hint: 'Multiplica dientes × vueltas de A (12 × 6 = 72 dientes en movimiento) y divide entre los dientes de C.',
    extraHint: 'A transmite 72 dientes a B (3 vueltas) y B transmite 72 dientes a C: 72 ÷ 8.',
    theme: {
      floor: '#2b323d', floorAlt: '#343c4a', path: '#8a6d3b',
      wall: '#4d5869', wallTop: '#707f96', hazard: '#171c24', hazardAlt: '#242b36',
      houseRoof: '#a36b2c', houseWall: '#7a889e', propType: 'gear', ambient: 'sparks', accent: '#ffc457'
    },
    map: [
      '########################',
      '#T.H....#..T..#...#...T#',
      '#..,..M.#..A..#.C.#.M..#',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#..N,,..#~~,,,#~,~#..###',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#E,S,,M.Z,,,A,B,,,B,,BP#',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#..A.,..#~~,,,#~,~#..###',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#T......#..T..#.A.#.T..#',
      '#...T...#.....#...#....#',
      '#.......#..T..#...#..T.#',
      '#TT.....#.....#...#...T#',
      '########################'
    ]
  },
  {
    name: 'Isla Eclipse',
    biome: 'Catedral Arcana',
    icon: '📚',
    color: '#4e9b62',
    lore: 'Gárgolas, espectros y tres archimagos custodian los libros prohibidos de la catedral nocturna.',
    tabletTip: 'Tablilla arcana: «Pronuncia en voz alta los números del 1 al 9 y mira su letra inicial.»',
    houseInfo: [
      'Claustro Arcano:\n«El Báculo del Eclipse es una de las armas más poderosas del reino. Responde bien al primer archimago.»'
    ],
    npcInfo: [
      { name: 'Malakor, el sabio', icon: '🧙‍♂️', text: '«Las criaturas de sombra bloquean el pasillo principal. Purifica la entrada y vence a los tres archimagos.»' }
    ],
    animals: [
      { icon: '🦉', name: 'Búho espectral', text: 'Sus plumas brillan con luz violeta.' },
      { icon: '🐈‍⬛', name: 'Gato negro', text: 'Camina sigiloso entre velas flotantes.' }
    ],
    beasts: [
      { icon: '👻', name: 'Espectro de Tinta', hp: 22, atk: 8, coins: 52 },
      { icon: '🦇', name: 'Gárgola Nocturna', hp: 24, atk: 8, coins: 58 },
      { icon: '🕷️', name: 'Tejedora Arcana', hp: 25, atk: 9, coins: 62 }
    ],
    minibosses: [
      {
        name: 'Archimaga Selene',
        icon: '🔮',
        prompt: '«¿Qué tiene ciudades pero no casas, montañas pero no árboles y ríos pero no agua?»',
        choices: ['Un mapa', 'Un sueño', 'Un libro en blanco'],
        answer: 'Un mapa',
        reward: { coins: 60, weaponId: 'eclipse_staff', text: '«¡Excelente! Toma el Báculo del Eclipse (+10 ATQ) y 60 monedas.»' }
      },
      {
        name: 'Caballero Sombrío',
        icon: '🥷',
        prompt: '«Si hay 3 manzanas en una cesta y tomas 2, ¿cuántas manzanas tienes?»',
        choices: ['1 manzana', '2 manzanas', '3 manzanas'],
        answer: '2 manzanas',
        reward: { coins: 65, stat: { hp: 3 }, text: '«¡Tienes las 2 que tomaste! Ganas +3 ❤️ Vida Máxima y 65 monedas.»' }
      },
      {
        name: 'Guardián del Grimorio',
        icon: '📖',
        prompt: '«Siempre está delante de ti, pero nunca puedes verlo ni tocarlo. ¿Qué es?»',
        choices: ['El futuro', 'El aire', 'La sombra'],
        answer: 'El futuro',
        reward: { coins: 70, stat: { atk: 1 }, text: '«¡Sabiduría oscura! Ganas +1 ⚔️ Ataque y 70 monedas.»' }
      }
    ],
    question: 'Un tomo sellado muestra esta serie:\nU, D, T, C, C, S, S, O, __\n¿Qué letra continúa la serie?',
    mode: 'text',
    answers: ['N'],
    hint: 'No busques saltos alfabéticos; cada letra es la inicial de un número en español.',
    extraHint: 'Uno, Dos, Tres, Cuatro, Cinco, Seis, Siete, Ocho... falta el 9.',
    theme: {
      floor: '#221830', floorAlt: '#2a1e3b', path: '#6b367a',
      wall: '#3c2954', wallTop: '#5b3f80', hazard: '#120b1c', hazardAlt: '#1e132e',
      houseRoof: '#6c3894', houseWall: '#9982b8', propType: 'bookshelf', ambient: 'runes', accent: '#d699ff'
    },
    map: [
      '########################',
      '#T.H....#..T..#...#...T#',
      '#..,..M.#..A..#.C.#.M..#',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#..N,,..#~~,,,#~,~#..###',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#E,S,,M.Z,,,A,B,,,B,,BP#',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#..A.,..#~~,,,#~,~#..###',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#T......#..T..#.A.#.T..#',
      '#...T...#.....#...#....#',
      '#.......#..T..#...#..T.#',
      '#TT.....#.....#...#...T#',
      '########################'
    ]
  },
  {
    name: 'Isla Final',
    biome: 'Ciudadela Celestial',
    icon: '🏆',
    color: '#8c7ac0',
    lore: 'La prueba suprema del reino. Derrota a las bestias legendarias y supera a los tres campeones celestiales.',
    tabletTip: 'Tablilla celestial: «Recuerda que el número 1 no es primo; los primeros cuatro primos empiezan en 2.»',
    houseInfo: [
      'Pabellón del Rey:\n«Usa todo el oro que hayas reunido en la Forja. Las bestias legendarias aquí son temibles.»'
    ],
    npcInfo: [
      { name: 'Astra, el oráculo', icon: '👼', text: '«Solo un verdadero campeón derrotará al grifo y al dragón celeste y responderá a los tres señores del cielo.»' }
    ],
    animals: [
      { icon: '🕊️', name: 'Paloma blanca', text: 'Vuela dejando destellos dorados.' },
      { icon: '🦄', name: 'Pegaso alado', text: 'Inclina la cabeza en señal de respeto.' }
    ],
    beasts: [
      { icon: '🦅', name: 'Grifo Dorado', hp: 25, atk: 9, coins: 65 },
      { icon: '🐉', name: 'Dragón Celeste', hp: 28, atk: 10, coins: 80 },
      { icon: '🦁', name: 'León Astral', hp: 28, atk: 10, coins: 85 }
    ],
    minibosses: [
      {
        name: 'Paladín Solar',
        icon: '☀️',
        prompt: '«Un rey tiene una corona de 12 gemas y un escudo de 4 lados. Si duplicas la corona y le sumas 3 escudos en lados, ¿cuánto da?»',
        choices: ['32', '36', '28'],
        answer: '36',
        reward: { coins: 80, weaponId: 'celestial_greatsword', text: '«¡(12×2) + (3×4) = 36! Empuña el Mandoble Celestial (+12 ATQ) y 80 monedas.»' }
      },
      {
        name: 'Serafín del Tiempo',
        icon: '⏳',
        prompt: '«Si el ayer de mañana es jueves, ¿qué día de la semana es HOY?»',
        choices: ['Miércoles', 'Jueves', 'Viernes'],
        answer: 'Jueves',
        reward: { coins: 85, stat: { def: 2 }, text: '«¡El ayer de mañana siempre es HOY! Ganas +2 🛡️ Defensa y 85 monedas.»' }
      },
      {
        name: 'Emperador del Cielo',
        icon: '👑',
        prompt: '«Último sello antes del Altar:\n¿Qué palabra de 5 letras se vuelve más corta si le añades 2 letras?»',
        choices: ['Corto', 'Largo', 'Peque'],
        answer: 'Corto',
        reward: { coins: 100, stat: { atk: 2, hp: 4 }, text: '«¡“Corto” se vuelve “más corto”! Recibe +2 ⚔️ ATQ, +4 ❤️ Vida Máx y 100 monedas.»' }
      }
    ],
    question: 'Código del Santuario del Cielo:\n1) Suma los primeros 4 números primos.\n2) Multiplica ese total por los lados de un hexágono.\n3) Resta el cuadrado de 5.\n¿Cuál es el código final?',
    mode: 'text',
    answers: ['77', 'SETENTA Y SIETE'],
    hint: 'Primeros 4 primos: 2 + 3 + 5 + 7 = 17. Un hexágono tiene 6 lados.',
    extraHint: 'Calcula (17 × 6) − 25 = 102 − 25.',
    theme: {
      floor: '#dfe6f5', floorAlt: '#ccd7ed', path: '#e8bf5a',
      wall: '#6e7da3', wallTop: '#9fb0d9', hazard: '#131d3b', hazardAlt: '#1e2f5e',
      houseRoof: '#d49d2a', houseWall: '#f7f9ff', propType: 'pillar', ambient: 'stars', accent: '#ffe27a'
    },
    map: [
      '########################',
      '#~~H~~~~#..T..#...#~~~T#',
      '#..,..M.#..A..#.C.#.M..#',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#..N,,..#~~,,,#~,~#..###',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#E,S,,M.Z,,,A,B,,,B,,BP#',
      '#..,,,..#~~,,,#~,~#..#.#',
      '#..A.,..#~~,,,#~,~#..###',
      '#..,,,..#..,,,#,,,#,,,.#',
      '#~~.....#..T..#.A.#.T..#',
      '#~~~T~~~#.....#...#~~~~#',
      '#~~~~~~~#..T..#...#~~~~#',
      '#~~~~~~~~~~~~~~~~~~~~~~#',
      '########################'
    ]
  }
];
