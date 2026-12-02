import { MARK_SUBPATHS } from "@/components/aguiar-labs-mark-paths"

/** Abertura da home: a silhueta da Aguiar Labs se desenha no centro e a tela
 *  some, revelando o site. Só aparece com <html data-intro="play"> (primeira
 *  visita da sessão; ver INTRO_SCRIPT na home). Clique ou tecla pulam. É
 *  decorativa: o conteúdo já está no HTML por baixo. */
export function IntroSplash() {
  return (
    // display:none inline é o padrão seguro: se o CSS da abertura não carregar
    // (cache velho do Turbopack em dev, CSS bloqueado), a tela nunca cobre o
    // site. Só a regra com !important em globals.css a mostra.
    <div aria-hidden style={{ display: "none" }} className="intro-splash fixed inset-0 z-[60] items-center justify-center bg-canvas">
      <div className="flex flex-col items-center gap-5">
        <svg viewBox="0 0 1024 1024" className="intro-mark size-40 text-fg sm:size-52">
          {/* Contorno: cada trecho se desenha (pathLength=1 deixa o dash
              independente do tamanho real). */}
          {MARK_SUBPATHS.map((d, i) => (
            <path
              key={i}
              d={d}
              pathLength={1}
              className="intro-mark-stroke"
              style={{ "--i": i } as React.CSSProperties}
            />
          ))}
          {/* Preenchimento: entra quando o traço termina. */}
          <path d={MARK_SUBPATHS.join("")} fillRule="evenodd" className="intro-mark-fill" />
        </svg>
        <span className="intro-mark-word text-sm font-medium tracking-[0.2em] text-mu uppercase">Aguiar Labs</span>
      </div>
    </div>
  )
}
