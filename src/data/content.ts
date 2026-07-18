export type Intensity = 'suave' | 'picante' | 'nuclear'

export type Challenge = {
  id: string
  text: string
  intensity: Intensity
  /** If true, text can include {player} / {player2} placeholders */
  needsPlayers?: 1 | 2
  category: 'reto' | 'shot' | 'confiesa' | 'actua'
}

export type Prompt = {
  id: string
  text: string
  intensity: Intensity
}

export const ROULETTE_SLICES = [
  { key: 'reto', label: 'RETO', color: '#FF6B4A' },
  { key: 'shot', label: 'SHOT', color: '#F5C542' },
  { key: 'confiesa', label: 'CONFIESA', color: '#2EC4B6' },
  { key: 'actua', label: 'ACTÚA', color: '#FF8FAB' },
  { key: 'reto', label: 'RETO', color: '#FF9F1C' },
  { key: 'shot', label: 'SHOT', color: '#E63946' },
  { key: 'confiesa', label: 'CONFIESA', color: '#4CC9F0' },
  { key: 'actua', label: 'ACTÚA', color: '#90BE6D' },
] as const

export const CHALLENGES: Challenge[] = [
  // RETOS
  { id: 'r1', category: 'reto', intensity: 'suave', text: 'Toma un trago e imita a {player} por 15 segundos.', needsPlayers: 1 },
  { id: 'r2', category: 'reto', intensity: 'suave', text: 'Elige a alguien para un brindis ridículo… y ambos toman.' },
  { id: 'r3', category: 'reto', intensity: 'picante', text: 'Manda un audio coqueto a {player} (o léelo en voz alta).', needsPlayers: 1 },
  { id: 'r4', category: 'reto', intensity: 'picante', text: 'Deja que el grupo elija tu próxima foto de perfil por 1 ronda (pose obligatoria).' },
  { id: 'r5', category: 'reto', intensity: 'picante', text: 'Baila algo sexy 20 segundos. Si te da pena, tomas doble.' },
  { id: 'r6', category: 'reto', intensity: 'nuclear', text: 'Siéntate en las piernas de {player} hasta la siguiente ronda.', needsPlayers: 1 },
  { id: 'r7', category: 'reto', intensity: 'picante', text: 'Cuenta tu fantasía más random… o toma 3.' },
  { id: 'r8', category: 'reto', intensity: 'suave', text: 'Inventa un apodo sucio para {player}. Si no da risa, tomas tú.', needsPlayers: 1 },
  { id: 'r9', category: 'reto', intensity: 'picante', text: 'Demuestra tu mejor cara de “ven pa’ acá” a {player}.', needsPlayers: 1 },
  { id: 'r10', category: 'reto', intensity: 'nuclear', text: 'El grupo te pone un reto picante en 10 segundos. Cumples o shots x2.' },
  { id: 'r11', category: 'reto', intensity: 'suave', text: 'Habla como borracho/a confesando un crush falso. 20 segundos.' },
  { id: 'r12', category: 'reto', intensity: 'picante', text: 'Elige: strip de una prenda accesoria (gorra/anillo/zapatos) o shot doble.' },
  { id: 'r13', category: 'reto', intensity: 'picante', text: 'Haz contacto visual intenso con {player} sin reírte 15 segundos.', needsPlayers: 1 },
  { id: 'r14', category: 'reto', intensity: 'suave', text: 'Canta el coro de una canción sensual. Si te trabas, tomas.' },
  { id: 'r15', category: 'reto', intensity: 'nuclear', text: 'Describe tu última cita / ligue sin decir nombres… el grupo adivina de quién hablas.' },
  { id: 'r16', category: 'reto', intensity: 'picante', text: 'Dale un cumplido muy atrevido a {player}. Si se pone rojo/a, {player} toma.', needsPlayers: 1 },
  { id: 'r17', category: 'reto', intensity: 'suave', text: 'Pasa el celular a la derecha: esa persona elige tu castigo suave.' },
  { id: 'r18', category: 'reto', intensity: 'picante', text: 'Representa una escena de telenovela hot con {player} (15s).', needsPlayers: 1 },
  { id: 'r19', category: 'reto', intensity: 'nuclear', text: 'Confiesa quién de la mesa te parece más atractivo/a. Sin escape.' },
  { id: 'r20', category: 'reto', intensity: 'picante', text: 'Haz 10 sentadillas diciendo un piropo en cada una. O toma 2.' },

  // SHOTS
  { id: 's1', category: 'shot', intensity: 'suave', text: '¡SHOT! Todos los que estén solteros toman.' },
  { id: 's2', category: 'shot', intensity: 'suave', text: 'Bebe si alguna vez mentiste para salir de una cita.' },
  { id: 's3', category: 'shot', intensity: 'picante', text: 'Bebe si has mandado nudes (o casi).' },
  { id: 's4', category: 'shot', intensity: 'picante', text: 'Bebe si has tenido un crush con alguien de esta mesa.' },
  { id: 's5', category: 'shot', intensity: 'suave', text: 'Bebe si te has emborrachado y mandado mensajes vergonzosos.' },
  { id: 's6', category: 'shot', intensity: 'nuclear', text: 'Bebe si has hecho algo que tus tíos NUNCA deben saber.' },
  { id: 's7', category: 'shot', intensity: 'picante', text: 'Bebe si has fantaseado con alguien “prohibido” (ex, amigo, etc.).' },
  { id: 's8', category: 'shot', intensity: 'suave', text: '{player} reparte 2 tragos a quien quiera.', needsPlayers: 1 },
  { id: 's9', category: 'shot', intensity: 'picante', text: 'Los que digan que “nunca hacen drama”… toman doble (mentirosos).' },
  { id: 's10', category: 'shot', intensity: 'suave', text: 'Cadena: cada uno toma y dice una palabra hot. Quien se trabe, doble.' },
  { id: 's11', category: 'shot', intensity: 'nuclear', text: 'Bebe si has tenido sexo en un lugar arriesgado.' },
  { id: 's12', category: 'shot', intensity: 'picante', text: 'Bebe si has stalked el Instagram de un ex esta semana.' },
  { id: 's13', category: 'shot', intensity: 'suave', text: '¡Todos toman! Brinden por la peor decisión del viaje.' },
  { id: 's14', category: 'shot', intensity: 'picante', text: '{player} y {player2} chocan vasos y toman mirándose.', needsPlayers: 2 },
  { id: 's15', category: 'shot', intensity: 'suave', text: 'Bebe si te da vergüenza bailar… y aun así lo harás luego.' },

  // CONFIESA
  { id: 'c1', category: 'confiesa', intensity: 'suave', text: '¿Cuál ha sido tu borrachera más vergonzosa?' },
  { id: 'c2', category: 'confiesa', intensity: 'picante', text: '¿Quién de aquí sería tu “sí en otra vida”?' },
  { id: 'c3', category: 'confiesa', intensity: 'picante', text: '¿Cuál es tu red flag favorito (aunque digas que no)?' },
  { id: 'c4', category: 'confiesa', intensity: 'nuclear', text: '¿Qué es lo más atrevido que has hecho en vacaciones?' },
  { id: 'c5', category: 'confiesa', intensity: 'suave', text: '¿A quién de la familia le esconderías un secreto… y a quién NO?' },
  { id: 'c6', category: 'confiesa', intensity: 'picante', text: '¿Prefieres: buena conversación o química salvaje? Explica sin filtro.' },
  { id: 'c7', category: 'confiesa', intensity: 'nuclear', text: 'Cuenta tu “casi” más intenso. Si no cuentas, shot x3.' },
  { id: 'c8', category: 'confiesa', intensity: 'picante', text: '¿Alguna vez te han cacheado en mentira romántica? Suéltalo.' },
  { id: 'c9', category: 'confiesa', intensity: 'suave', text: '¿Quién cree que es el/la más drama de la mesa? Justifica.' },
  { id: 'c10', category: 'confiesa', intensity: 'picante', text: '¿Qué app borrarías si tu pareja / crush viera tu celular ahora?' },
  { id: 'c11', category: 'confiesa', intensity: 'nuclear', text: 'Di en voz alta tu tipo ideal… mirando a alguien de la mesa.' },
  { id: 'c12', category: 'confiesa', intensity: 'suave', text: 'Confiesa una mentira tonta que hayas dicho hoy.' },
  { id: 'c13', category: 'confiesa', intensity: 'picante', text: '¿Te ligarías a alguien solo por una noche de viaje? Sé honesto/a.' },
  { id: 'c14', category: 'confiesa', intensity: 'picante', text: '¿Quién aquí da más “peligro silencioso”?' },
  { id: 'c15', category: 'confiesa', intensity: 'nuclear', text: '¿Qué secreto tuyo haría callar la mesa 5 segundos?' },

  // ACTÚA
  { id: 'a1', category: 'actua', intensity: 'suave', text: 'Actúa como si estuvieras ligando en la barra… con {player}.', needsPlayers: 1 },
  { id: 'a2', category: 'actua', intensity: 'picante', text: 'Haz una catwalk sensual hasta {player} y vuelve.', needsPlayers: 1 },
  { id: 'a3', category: 'actua', intensity: 'picante', text: 'Representa un orgasmo falso de película mala. 10 segundos.' },
  { id: 'a4', category: 'actua', intensity: 'suave', text: 'Imita a PAPI CARLOS dando un sermón… pero en modo DJ de playa.' },
  { id: 'a5', category: 'actua', intensity: 'nuclear', text: 'Escena: te acaban de descubrir en algo hot. Improvisa tu excusa.' },
  { id: 'a6', category: 'actua', intensity: 'picante', text: 'Dale a {player} tu mejor “beso en la mano” dramático.', needsPlayers: 1 },
  { id: 'a7', category: 'actua', intensity: 'suave', text: 'Haz un comercial de cerveza siendo 200% seductor/a.' },
  { id: 'a8', category: 'actua', intensity: 'picante', text: 'Tú y {player}: pelea de miradas + un cumplido sucio al final.', needsPlayers: 1 },
  { id: 'a9', category: 'actua', intensity: 'nuclear', text: 'Narra tu “noche loca inventada” como si fuera real. 30 segundos.' },
  { id: 'a10', category: 'actua', intensity: 'suave', text: 'Baila reggaetón sentado/a. Si no, tomas.' },
  { id: 'a11', category: 'actua', intensity: 'picante', text: 'Susurra algo picarón al oído de {player} (puede ser inventado).', needsPlayers: 1 },
  { id: 'a12', category: 'actua', intensity: 'suave', text: 'Haz karaoke de una canción romántica mirando a {player}.', needsPlayers: 1 },
]

export const MOST_LIKELY: Prompt[] = [
  { id: 'm1', intensity: 'suave', text: '¿Quién es más probable que arme la fiesta y luego desaparezca a dormir?' },
  { id: 'm2', intensity: 'suave', text: '¿Quién es más probable que pida “la última”… y tome cuatro más?' },
  { id: 'm3', intensity: 'picante', text: '¿Quién es más probable que termine ligando esta noche?' },
  { id: 'm4', intensity: 'picante', text: '¿Quién es más probable que mande un mensaje arrepentido a las 3am?' },
  { id: 'm5', intensity: 'nuclear', text: '¿Quién es más probable que tenga el historial más sucio del celular?' },
  { id: 'm6', intensity: 'suave', text: '¿Quién es más probable que cause un drama sin querer?' },
  { id: 'm7', intensity: 'picante', text: '¿Quién es más probable que sea el/la más bueno/a en la cama? (según chisme)' },
  { id: 'm8', intensity: 'picante', text: '¿Quién es más probable que tenga un crush secreto en alguien de aquí?' },
  { id: 'm9', intensity: 'suave', text: '¿Quién es más probable que gaste todo el presupuesto en tragos?' },
  { id: 'm10', intensity: 'nuclear', text: '¿Quién es más probable que tenga una historia que NO puede contar con tíos cerca?' },
  { id: 'm11', intensity: 'picante', text: '¿Quién es más probable que diga “solo un beso”… y no sea solo un beso?' },
  { id: 'm12', intensity: 'suave', text: '¿Quién es más probable que se vuelva filósofo/a después del tercer trago?' },
  { id: 'm13', intensity: 'picante', text: '¿Quién es más probable que baile de forma ilegalmente sensual?' },
  { id: 'm14', intensity: 'nuclear', text: '¿Quién es más probable que haya tenido un almost-affair / situationship tóxico?' },
  { id: 'm15', intensity: 'suave', text: '¿Quién es más probable que organice el after… en el hotel?' },
  { id: 'm16', intensity: 'picante', text: '¿Quién es más probable que sea el/la más celoso/a?' },
  { id: 'm17', intensity: 'picante', text: '¿Quién es más probable que flirtee con el/la mesero/a?' },
  { id: 'm18', intensity: 'suave', text: '¿Quién es más probable que grabe un video vergonzoso del grupo?' },
  { id: 'm19', intensity: 'nuclear', text: '¿Quién es más probable que tenga el “body count” más alto?' },
  { id: 'm20', intensity: 'picante', text: '¿Quién es más probable que diga “no estoy borracho/a”… mentira evidente?' },
  { id: 'm21', intensity: 'suave', text: '¿Quién es más probable que robe comida del plato de otro?' },
  { id: 'm22', intensity: 'picante', text: '¿Quién es más probable que tenga chats que nadie debería leer?' },
  { id: 'm23', intensity: 'nuclear', text: '¿Quién es más probable que acepte un reto hot sin pensarlo?' },
  { id: 'm24', intensity: 'suave', text: '¿Quién es más probable que llore de la risa hasta no poder respirar?' },
]

export const NEVER_HAVE_I_EVER: Prompt[] = [
  { id: 'n1', intensity: 'suave', text: 'Yo nunca he mentido sobre mi edad.' },
  { id: 'n2', intensity: 'suave', text: 'Yo nunca he fingido estar enfermo/a para no ir a algo familiar.' },
  { id: 'n3', intensity: 'picante', text: 'Yo nunca he mandado un mensaje picante al destinatario equivocado.' },
  { id: 'n4', intensity: 'picante', text: 'Yo nunca he tenido un crush con la pareja de un amigo/a.' },
  { id: 'n5', intensity: 'nuclear', text: 'Yo nunca he tenido sexo en la playa / carro / lugar público.' },
  { id: 'n6', intensity: 'suave', text: 'Yo nunca he bailado arriba de una mesa.' },
  { id: 'n7', intensity: 'picante', text: 'Yo nunca he usado una app de citas solo por aburrimiento… y pasó algo.' },
  { id: 'n8', intensity: 'picante', text: 'Yo nunca he fantaseado con alguien de este grupo.' },
  { id: 'n9', intensity: 'suave', text: 'Yo nunca he llorado borracho/a por un ex.' },
  { id: 'n10', intensity: 'nuclear', text: 'Yo nunca he tenido un trío o me lo han propuesto en serio.' },
  { id: 'n11', intensity: 'picante', text: 'Yo nunca he ghosteado a alguien después de algo íntimo.' },
  { id: 'n12', intensity: 'suave', text: 'Yo nunca he robado un trago / shot de otra persona.' },
  { id: 'n13', intensity: 'picante', text: 'Yo nunca he besado a más de una persona en la misma noche.' },
  { id: 'n14', intensity: 'nuclear', text: 'Yo nunca he grabado / pedido algo hot por video o audio.' },
  { id: 'n15', intensity: 'suave', text: 'Yo nunca he fingido que me gustaba una canción para ligar.' },
  { id: 'n16', intensity: 'picante', text: 'Yo nunca he tenido un “amigo/a con derechos”.' },
  { id: 'n17', intensity: 'picante', text: 'Yo nunca he mirado stories de alguien 10 veces “sin querer”.' },
  { id: 'n18', intensity: 'nuclear', text: 'Yo nunca he hecho algo que empezó con “solo esta vez”.' },
  { id: 'n19', intensity: 'suave', text: 'Yo nunca he peinado mi historia para quedar mejor en una anécdota.' },
  { id: 'n20', intensity: 'picante', text: 'Yo nunca he tenido un almost kiss vergón en una fiesta.' },
  { id: 'n21', intensity: 'suave', text: 'Yo nunca he dicho “voy tranquilo/a” y terminé destrozado/a.' },
  { id: 'n22', intensity: 'nuclear', text: 'Yo nunca he tenido sexo con alguien cuyo nombre no recordaba al día siguiente.' },
  { id: 'n23', intensity: 'picante', text: 'Yo nunca he usado alcohol como excusa para un beso.' },
  { id: 'n24', intensity: 'suave', text: 'Yo nunca he escondido la cuenta del bar a alguien de la familia.' },
]

export const TRUTH_OR_SHOT: Prompt[] = [
  { id: 't1', intensity: 'suave', text: '¿Cuál es tu peor gusto culposo en parejas / ligues?' },
  { id: 't2', intensity: 'picante', text: '¿Qué es lo más atrevido que harías esta noche si nadie juzgara?' },
  { id: 't3', intensity: 'picante', text: '¿A quién de aquí le pedirías un baile lento… ya?' },
  { id: 't4', intensity: 'nuclear', text: 'Describe tu turn-on más random. Sin filtro.' },
  { id: 't5', intensity: 'suave', text: '¿Qué chisme del grupo sabes y nadie cree que sabes?' },
  { id: 't6', intensity: 'picante', text: '¿Prefieres: 1 noche intensa o 1 mes de tensión sexual?' },
  { id: 't7', intensity: 'nuclear', text: '¿Cuál es tu mayor inseguridad en la intimidad?' },
  { id: 't8', intensity: 'suave', text: 'Si pudieras borrar UNA foto del grupo, ¿cuál sería?' },
  { id: 't9', intensity: 'picante', text: '¿Quién aquí te pondría nervioso/a si te guiña el ojo?' },
  { id: 't10', intensity: 'nuclear', text: 'Cuenta tu experiencia más “wtf pero rica” (versión PG-13 o toma).' },
  { id: 't11', intensity: 'suave', text: '¿Quién es el/la más mentiroso/a de la mesa y por qué?' },
  { id: 't12', intensity: 'picante', text: '¿Has fingido un orgasmo? Sé brutalmente honesto/a.' },
  { id: 't13', intensity: 'picante', text: '¿Qué harías si te quedaras a solas con tu crush 1 hora?' },
  { id: 't14', intensity: 'suave', text: '¿Cuál es tu hangover ritual más patético?' },
  { id: 't15', intensity: 'nuclear', text: '¿Qué secreto tuyo vale un shot triple para NO contarlo… y aún así?' },
]

export function fillPlayers(
  text: string,
  players: { name: string }[],
  seed: number,
): { text: string; mentioned: string[] } {
  const mentioned: string[] = []
  if (players.length === 0) return { text, mentioned }

  const rand = mulberryFrom(seed)
  const pick = () => players[Math.floor(rand() * players.length)].name

  let out = text
  if (out.includes('{player2}')) {
    let a = pick()
    let b = pick()
    let guard = 0
    while (b === a && players.length > 1 && guard < 8) {
      b = pick()
      guard += 1
    }
    mentioned.push(a, b)
    out = out.replace('{player}', a).replace('{player2}', b)
  } else if (out.includes('{player}')) {
    const a = pick()
    mentioned.push(a)
    out = out.replace(/\{player\}/g, a)
  }
  return { text: out, mentioned }
}

function mulberryFrom(seed: number) {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

export function filterByIntensity<T extends { intensity: Intensity }>(
  items: T[],
  max: Intensity,
): T[] {
  const rank = { suave: 0, picante: 1, nuclear: 2 }
  return items.filter((i) => rank[i.intensity] <= rank[max])
}
