"use client";

import { useState } from "react";

const faqData = [
  {
    q: "Como funciona uma sessão on-line?",
    a: "Por videochamada, em um horário combinado. Você só precisa de um lugar tranquilo, fones e conexão. Eu conduzo todo o processo do outro lado.",
  },
  {
    q: "Preciso de algum preparo antes?",
    a: "Nada complexo. Beba água, evite marcar compromissos logo depois e venha com disposição para falar do que está incomodando.",
  },
  {
    q: "Quanto tempo dura o processo?",
    a: "Depende do que aparece. Muitas pessoas sentem mudança já na primeira sessão; questões antigas e familiares costumam pedir algumas sessões de continuidade.",
  },
  {
    q: "Funciona mesmo à distância?",
    a: "Sim. O trabalho sistêmico e energético acontece no campo, e o campo não depende de distância física. O resultado é o mesmo do atendimento presencial.",
  },
  {
    q: "Como agendo minha primeira sessão?",
    a: "Me chame no WhatsApp. Conversamos rapidamente sobre o que você está buscando e eu indico o caminho mais adequado para começar.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState(-1);

  return (
    <div className="flex flex-col border-t border-gold/15">
      {faqData.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-b border-gold/15">
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-5 px-1 py-6 text-left font-serif text-[clamp(20px,2.4vw,25px)] text-cream transition-colors hover:text-gold"
            >
              <span>{f.q}</span>
              <span
                className="flex-none text-[22px] font-light text-gold transition-transform duration-[400ms]"
                style={{ transform: isOpen ? "rotate(135deg)" : "rotate(0deg)" }}
              >
                +
              </span>
            </button>
            <div
              className="overflow-hidden transition-[max-height,opacity] duration-500"
              style={{
                maxHeight: isOpen ? "320px" : "0px",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <p className="m-0 max-w-[44em] px-1 pb-7 text-base leading-[1.75] text-body-dim">
                {f.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
