// Estilos de capa para scripts/blog-cover.ts.
//
// Este arquivo é irmão de lib/blog/cover-styles.ts no aguiarlabs e deve ser
// mantido em sincronia com ele: mexer no estilo de um lado recalibra a marca
// dos dois sites, que é o ponto.
//
// prompt = <estilo> + <assunto do post, de coverSubject no JSON> + <restrições> + <paleta do estilo>
//
// Guia de uso e assuntos que funcionaram: docs/blog-covers/README.md

const GRAYSCALE = "Strictly monochrome grayscale, no color at all."

export const COVER_STYLES = {
  render3d: {
    label: "Render 3D escuro",
    prompt:
      "Moody dark studio 3D render. Matte black and graphite geometric objects in a minimal composition. Soft rim lighting, shallow depth of field, premium minimal product-photography feel, near-black background, lots of negative space.",
    palette: GRAYSCALE,
  },
  halftone: {
    label: "Halftone / risografia",
    prompt:
      "Risograph-inspired abstract editorial illustration. Coarse halftone dot texture, bold simple geometric shapes, near-black background printed with off-white and mid-gray ink only, visible print grain and slight misregistration.",
    palette: GRAYSCALE,
  },
  // Cena narrativa com personagem, no lugar de objeto abstrato. O creme quente
  // nos realces é parte do estilo: em cinza puro a gravura perde o ar de papel.
  engraving: {
    label: "Gravura pontilhada",
    prompt:
      "Dark editorial illustration in the style of a fine stippled ink engraving. Dense black shadows, highlights rendered in warm off-white stipple and fine linework, heavy film grain and paper texture, strong single light source, cinematic wide composition, quiet contemplative mood.",
    palette: "Monochrome, near-black and warm off-white only, no other color.",
  },
  // Card branco com sombra dura sobre fundo chapado, cercado de stickers
  // desenhados à mão. Único estilo com cor: o fundo muda por candidata
  // (backgrounds), para comparar as três lado a lado.
  sticker: {
    label: "Card com stickers",
    prompt:
      "Flat hand-drawn vector illustration in a playful neo-brutalist sticker style. A solid flat background color fills the whole frame. Centered, a large white rectangular card with softly curved corners, a thick black outline and a hard offset solid black drop shadow toward the lower right, occupying about half the frame width with generous empty margin on every side. Inside the card, a simple bold illustration of the subject drawn with thick black ink outlines and flat fills. Around the card, five small doodle stickers with thick black outlines and flat fills, placed near the card edges: a spiky sparkle burst, a small star with a smiling face, a speech bubble with three dots, a tiny wireframe globe with sparkles, a small laptop with a heart on its screen. Clean confident ink lines, no gradients, no realistic shading, no texture.",
    palette:
      "Limited flat palette: the background color, pure white card, pure black outlines and shadows, warm mustard yellow and soft lilac as small accents on the stickers and subject.",
    backgrounds: ["burnt orange", "soft lilac", "muted sage green"],
  },
  // Cena quente na linha do site do Chattie (trychattie.com): fundo creme,
  // colinas em camadas com halftone, doodles de traço grosso e o assunto em
  // peças inclinadas com sombra dura. Diferente do sticker, os elementos
  // compõem uma paisagem em vez de enfeites soltos ao redor de um card.
  // Criado em 2026-12-13 só neste site; ainda não copiado para o
  // cover-styles.ts do aguiarlabs.
  landscape: {
    label: "Cena quente (linha Chattie)",
    prompt:
      "Warm, playful editorial illustration in a hand-drawn neo-brutalist style, like the hero of a modern SaaS landing page. Warm cream background with a soft peach glow in one upper corner. The lower third of the frame is a layered landscape of rolling flat hills in soft lilac, muted sage green and burnt orange, the orange hill filled with a fine halftone dot pattern. In the sky, a few small doodles drawn with thick black ink outlines: a simple sun with short rays and a small puffy cloud. In the center foreground, the subject drawn as chunky objects with thick black outlines and flat fills, slightly tilted at different angles, each with a hard offset solid black drop shadow. Clean confident ink lines, flat color, no realistic shading.",
    palette:
      "Warm cream, deep forest green, burnt orange, soft lilac and muted sage green, with pure black outlines and shadows. No other colors.",
  },
} as const

export type CoverStyleId = keyof typeof COVER_STYLES

export const ACTIVE_COVER_STYLE: CoverStyleId = "render3d"

// Uma capa serve os cinco locales, então a imagem nunca carrega texto.
// É também por isso que ela diverge do resend.com, onde o título vive dentro
// da imagem: com cinco idiomas isso seriam cinco imagens por post.
export const COVER_CONSTRAINTS =
  "Absolutely no text, no letters, no numbers, no logos, no watermarks, no readable screens."

export function isCoverStyleId(value: string): value is CoverStyleId {
  return Object.hasOwn(COVER_STYLES, value)
}

/** `variant` (0, 1, 2…) escolhe o fundo nos estilos que têm `backgrounds`;
 *  nos outros é ignorado e as candidatas saem do mesmo prompt. */
export function buildCoverPrompt(
  subject: string,
  style: CoverStyleId = ACTIVE_COVER_STYLE,
  variant = 0,
): string {
  const def: { prompt: string; palette: string; backgrounds?: readonly string[] } = COVER_STYLES[style]
  const bg = def.backgrounds?.length
    ? ` Background color: flat ${def.backgrounds[variant % def.backgrounds.length]}.`
    : ""
  return `${def.prompt} ${subject.trim()} ${COVER_CONSTRAINTS} ${def.palette}${bg}`
}
