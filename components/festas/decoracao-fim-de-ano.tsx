"use client"

import { useSyncExternalStore } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { rotaIniciativa } from "@/lib/compartilhando-recursos"
import { decoracoes } from "@/lib/constants"

/** Peças de cada tema, em public/images/<tema>. O elemento pai define onde cada uma se apoia. */
const pecas = {
  // Pendurada no menu, na frente do fundo e atrás dos links. No tablet o menu não tem espaço para ela,
  // e enquanto alguém preenche o formulário ela some para não cobrir o que está sendo digitado
  canto: { width: 640, height: 360, className: "absolute right-0 top-0 -z-10 w-36 transition-opacity in-has-[form_:focus]:opacity-0 min-[22.5rem]:w-44 md:max-lg:hidden lg:w-64 xl:w-80" },
  logo: { width: 136, height: 100, className: "absolute -left-1.5 -top-4 w-9 -rotate-14" },
  // Só onde sobra margem ao lado do conteúdo, que diminui em 2xl com o container mais largo
  selo: { width: 240, height: 240, className: "fixed bottom-8 left-4 z-20 hidden w-16 min-[88rem]:block 2xl:left-1 min-[106rem]:left-4 min-[106rem]:w-24" },
  rodape: { width: 1440, height: 320, className: "absolute bottom-0 left-1/2 -z-10 w-full min-w-3xl -translate-x-1/2 opacity-60" },
} as const

/** Confere a data de novo a cada minuto, para o tema trocar também em página que já estava aberta. */
function aCadaMinuto(conferir: () => void) {
  const relogio = setInterval(conferir, 60_000)
  return () => clearInterval(relogio)
}

function temaDaData() {
  const agora = Date.now()
  return decoracoes.find(({ inicio, fim }) => agora >= Date.parse(inicio) && agora < Date.parse(fim))?.tema ?? null
}

/**
 * Decoração do tema em vigor. As páginas são estáticas, então a data é lida no navegador e o HTML
 * do servidor sai sem decoração. A iniciativa fica de fora porque é onde os documentos são validados.
 */
export function DecoracaoFimDeAno({ peca }: { peca: keyof typeof pecas }) {
  const tema = useSyncExternalStore(aCadaMinuto, temaDaData, () => null)
  const naIniciativa = usePathname().startsWith(rotaIniciativa)
  if (!tema || naIniciativa) return null

  const { width, height, className } = pecas[peca]

  return (
    <Image
      src={`/images/${tema}/${peca}.svg`}
      alt=""
      width={width}
      height={height}
      className={`pointer-events-none h-auto max-w-none ${className}`}
    />
  )
}
