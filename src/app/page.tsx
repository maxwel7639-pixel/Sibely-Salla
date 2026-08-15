import Image from "next/image";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import StickyStack from "@/components/StickyStack";
import FaqAccordion from "@/components/FaqAccordion";
import FixedGlow from "@/components/FixedGlow";
import { servicos, passos, depoimentos, waLink } from "@/lib/content";

function Divider() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-16">
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/40" />
        <div className="h-[9px] w-[9px] rotate-45 border border-gold" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/40" />
      </div>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="m-0 mb-[18px] text-[11px] tracking-[0.3em] uppercase text-gold">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <div className="relative overflow-x-hidden bg-ink font-sans">
      <FixedGlow />
      <Nav />

      {/* Hero */}
      <section
        id="top"
        className="relative z-10 mx-auto max-w-[1280px] px-5 pt-[clamp(120px,16vh,190px)] pb-[clamp(70px,10vh,120px)] sm:px-16"
      >
        <div className="grid items-center gap-x-16 gap-y-12 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          <Reveal>
            <div className="mb-[30px] inline-flex items-center gap-[10px] rounded-full border border-gold/30 px-4 py-2">
              <span className="h-[5px] w-[5px] rounded-full bg-gold" />
              <span className="text-[10.5px] tracking-[0.22em] uppercase text-gold">
                Terapia Integrativa e Sistêmica · 100% On-line
              </span>
            </div>
            <h1 className="m-0 mb-2 font-serif text-[clamp(52px,8.5vw,104px)] font-light leading-[0.95] tracking-[-0.01em] text-cream-bright">
              Sibéllÿ Sãlla
            </h1>
            <p className="m-0 mb-[34px] text-xs tracking-[0.3em] uppercase text-taupe">
              Terapeuta Integrativa e Sistêmica
            </p>
            <p className="m-0 mb-10 max-w-[20em] font-serif text-[clamp(23px,3.2vw,33px)] leading-[1.38] text-cream-italic italic text-pretty">
              Identifique a origem dos padrões que bloqueiam a sua vida — e
              comece a se libertar deles.
            </p>
            <div className="mb-[38px] flex flex-wrap gap-[14px]">
              <a
                href={waLink("Olá, Sibéllÿ! Quero agendar minha sessão.")}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-[34px] py-[17px] text-[12.5px] leading-none font-semibold tracking-[0.14em] uppercase text-[#120E06] shadow-[0_18px_44px_rgba(201,162,75,0.24)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_26px_60px_rgba(201,162,75,0.36)]"
                style={{
                  background: "linear-gradient(140deg,#D8B460,#B98F3C)",
                }}
              >
                Agende sua sessão
              </a>
              <a
                href="#atendimentos"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-cream/20 px-[34px] py-[17px] text-[12.5px] leading-none tracking-[0.14em] uppercase text-cream transition-all duration-300 hover:-translate-y-[3px] hover:border-gold hover:text-gold"
              >
                Conhecer o atendimento
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[15px] tracking-[0.14em] text-gold">
                ★★★★★
              </span>
              <span className="text-[13px] text-taupe">
                5,0 · 14 avaliações no Google
              </span>
            </div>
          </Reveal>

          <Reveal className="mx-auto w-full max-w-[400px]">
            <TiltCard max={10}>
              <div className="relative h-full">
                <div className="absolute -inset-3.5 rounded-t-[280px] rounded-b-[18px] border border-gold/20 [transform:translateZ(-40px)]" />
                <div className="relative h-[clamp(400px,62vh,600px)] overflow-hidden rounded-t-[280px] rounded-b-[14px] shadow-[0_40px_90px_rgba(0,0,0,0.6)]">
                  <Image
                    src="/images/sib-hero.webp"
                    alt="Sibéllÿ Sãlla, terapeuta integrativa e sistêmica"
                    fill
                    priority
                    sizes="(max-width: 640px) 90vw, 400px"
                    className="object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute -bottom-[26px] -left-[26px] rounded-xl border border-gold/30 bg-[#14110F]/90 px-[22px] py-4 backdrop-blur-sm [transform:translateZ(60px)]">
                  <div className="font-serif text-[26px] leading-none text-gold">
                    14 anos
                  </div>
                  <div className="mt-1 text-[10px] tracking-[0.2em] uppercase text-taupe">
                    de escuta e cuidado
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <Divider />

      {/* Sobre */}
      <section
        id="sobre"
        className="relative z-10 mx-auto max-w-[1280px] px-5 py-[clamp(80px,12vh,140px)] sm:px-16"
      >
        <div className="grid items-center gap-x-[84px] gap-y-12 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          <Reveal className="order-2 mx-auto w-full max-w-[400px]">
            <TiltCard max={8}>
              <div className="relative h-full">
                <div className="relative aspect-[504/770] overflow-hidden rounded-2xl shadow-[0_34px_80px_rgba(0,0,0,0.55)]">
                  <Image
                    src="/images/sib-sobre.webp"
                    alt="Sibéllÿ Sãlla em atendimento"
                    fill
                    sizes="(max-width: 640px) 90vw, 400px"
                    className="object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-gold/20 [transform:translateZ(45px)]" />
              </div>
            </TiltCard>
          </Reveal>

          <Reveal>
            <Eyebrow>Quem sou eu</Eyebrow>
            <h2 className="m-0 mb-7 font-serif text-[clamp(34px,5vw,58px)] font-light leading-[1.08] text-cream-bright">
              A dor quase nunca é só o que aparece na superfície.
            </h2>
            <div className="flex max-w-[34em] flex-col gap-[18px] text-[16.5px] leading-[1.75] text-body">
              <p className="m-0">
                Sou Sibéllÿ Sãlla, terapeuta integrativa e sistêmica. Há anos
                acompanho pessoas que já tentaram de tudo para se sentir
                melhor e seguem presas na mesma história — a mesma dor, o
                mesmo bloqueio, o mesmo ciclo.
              </p>
              <p className="m-0">
                O que aprendi na prática é que o sintoma é o aviso, não a
                causa. Padrões familiares, emocionais e energéticos se
                repetem em silêncio por gerações, e é ali que o trabalho
                precisa chegar.
              </p>
              <p className="m-0">
                Meu atendimento une constelação sistêmica, Mesa Quântica, IRT
                e Reiki para ir até a origem, com acolhimento e sem pressa.
                Você não precisa entender tudo antes de começar — só precisa
                dar o primeiro passo.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-[10px]">
              {[
                "Atendimento 100% online",
                "Constelação Sistêmica",
                "Terapia Integrativa",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold/30 px-[18px] py-[9px] text-[11.5px] tracking-[0.14em] uppercase text-cream-dim"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Atendimentos */}
      <section
        id="atendimentos"
        className="relative z-10 bg-gradient-to-b from-ink via-[#14110F] to-ink px-5 py-[clamp(80px,12vh,140px)] sm:px-16"
      >
        <div className="mx-auto max-w-[1280px]">
          <Reveal className="mb-[clamp(46px,6vw,72px)] max-w-[34em]">
            <Eyebrow>Atendimentos</Eyebrow>
            <h2 className="m-0 mb-5 font-serif text-[clamp(34px,5vw,58px)] font-light leading-[1.08] text-cream-bright">
              Caminhos para chegar à causa
            </h2>
            <p className="m-0 text-[16.5px] leading-[1.75] text-body">
              Cada sessão é conduzida por videochamada, do lugar onde você se
              sentir segura. Escolha por onde quer começar — se estiver em
              dúvida, me conte o que está sentindo e eu indico.
            </p>
          </Reveal>

          {/* Mobile: sticky-stacking cards */}
          <div className="md:hidden">
            <StickyStack>
              {servicos.map((s) => (
                <div
                  key={s.nome}
                  className="mx-auto flex max-w-xl flex-col overflow-hidden rounded-2xl border border-gold/15 bg-[#181411] shadow-[0_34px_70px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative h-[240px]">
                    <Image
                      src={s.image}
                      alt={s.nome}
                      fill
                      sizes="90vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-[14px] px-8 pb-9 pt-7">
                    <h3 className="m-0 font-serif text-[26px] leading-[1.2] font-normal text-cream-bright">
                      {s.nome}
                    </h3>
                    <p className="m-0 text-[15px] leading-[1.65] text-body-dim">
                      {s.desc}
                    </p>
                    <a
                      href={s.wa}
                      target="_blank"
                      rel="noopener"
                      className="group inline-flex items-center gap-[9px] text-[11.5px] tracking-[0.18em] uppercase text-gold hover:text-gold-bright"
                    >
                      Agendar no WhatsApp{" "}
                      <span className="text-sm transition-transform duration-300 group-hover:translate-x-[6px]">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              ))}
            </StickyStack>
          </div>

          {/* Desktop: side-by-side grid */}
          <div className="hidden gap-[26px] md:grid md:[grid-template-columns:repeat(auto-fit,minmax(270px,1fr))]">
            {servicos.map((s) => (
              <Reveal key={s.nome}>
                <TiltCard max={12} className="h-full">
                  <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gold/15 bg-[#181411]/85 transition-[border-color,box-shadow] duration-300 hover:border-gold/40 hover:shadow-[0_34px_70px_rgba(0,0,0,0.55)]">
                    <div className="relative h-[210px]">
                      <Image
                        src={s.image}
                        alt={s.nome}
                        fill
                        sizes="320px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-[14px] px-6 pb-7 pt-[26px] [transform:translateZ(30px)]">
                      <h3 className="m-0 font-serif text-[26px] leading-[1.2] font-normal text-cream-bright">
                        {s.nome}
                      </h3>
                      <p className="m-0 flex-1 text-[15px] leading-[1.65] text-body-dim">
                        {s.desc}
                      </p>
                      <a
                        href={s.wa}
                        target="_blank"
                        rel="noopener"
                        className="group inline-flex items-center gap-[9px] text-[11.5px] tracking-[0.18em] uppercase text-gold hover:text-gold-bright"
                      >
                        Agendar no WhatsApp{" "}
                        <span className="text-sm transition-transform duration-300 group-hover:translate-x-[6px]">
                          →
                        </span>
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="relative z-10 mx-auto max-w-[1280px] px-5 py-[clamp(80px,12vh,140px)] sm:px-16">
        <Reveal className="mb-[clamp(46px,6vw,68px)] max-w-[34em]">
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className="m-0 mb-5 font-serif text-[clamp(34px,5vw,58px)] font-light leading-[1.08] text-cream-bright">
            Simples, do começo ao fim
          </h2>
          <p className="m-0 text-[16.5px] leading-[1.75] text-body">
            A distância não é limitação. O trabalho energético e sistêmico
            acontece no campo — e o campo não depende de endereço. Funciona
            igual, esteja você em Passo Fundo ou do outro lado do país.
          </p>
        </Reveal>
        {/* Mobile: sticky-stacking cards */}
        <div className="md:hidden">
          <StickyStack>
            {passos.map((p) => (
              <div
                key={p.n}
                className="mx-auto max-w-lg rounded-2xl border border-gold/15 bg-[#14110F] px-8 pb-9 pt-[38px] shadow-[0_34px_70px_rgba(0,0,0,0.5)]"
              >
                <div className="mb-[18px] font-serif text-[56px] leading-none text-gold/35">
                  {p.n}
                </div>
                <h3 className="m-0 mb-3 font-serif text-2xl leading-[1.25] font-normal text-cream-bright">
                  {p.titulo}
                </h3>
                <p className="m-0 text-[15px] leading-[1.7] text-body-dim">
                  {p.desc}
                </p>
              </div>
            ))}
          </StickyStack>
        </div>

        {/* Desktop: side-by-side grid */}
        <div className="hidden gap-[28px] md:grid md:[grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
          {passos.map((p) => (
            <Reveal key={p.n}>
              <TiltCard max={9} className="h-full">
                <div className="h-full rounded-2xl border border-gold/15 bg-[#14110F]/70 px-7 pb-8 pt-[34px] transition-colors duration-300 hover:border-gold/35">
                  <div className="mb-[18px] font-serif text-[56px] leading-none text-gold/35 [transform:translateZ(40px)]">
                    {p.n}
                  </div>
                  <h3 className="m-0 mb-3 font-serif text-2xl leading-[1.25] font-normal text-cream-bright [transform:translateZ(24px)]">
                    {p.titulo}
                  </h3>
                  <p className="m-0 text-[15px] leading-[1.7] text-body-dim">
                    {p.desc}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Depoimentos */}
      <section
        id="depoimentos"
        className="relative z-10 bg-gradient-to-b from-ink via-[#14110F] to-ink px-5 py-[clamp(80px,12vh,140px)] sm:px-16"
      >
        <div className="mx-auto max-w-[1280px]">
          <Reveal className="mb-[clamp(40px,5vw,60px)] flex flex-wrap items-end justify-between gap-7">
            <div className="max-w-[26em]">
              <Eyebrow>Depoimentos</Eyebrow>
              <h2 className="m-0 font-serif text-[clamp(34px,5vw,58px)] font-light leading-[1.08] text-cream-bright">
                Quem já passou por aqui
              </h2>
            </div>
            <div className="flex items-center gap-[18px] rounded-2xl border border-gold/25 bg-[#181411]/70 px-[26px] py-5">
              <div className="font-serif text-[44px] leading-none text-gold">
                5,0
              </div>
              <div>
                <div className="text-[13px] tracking-[0.14em] text-gold">
                  ★★★★★
                </div>
                <div className="mt-[5px] text-[12.5px] text-taupe">
                  14 avaliações no Google
                </div>
              </div>
            </div>
          </Reveal>
          {/* Mobile: sticky-stacking cards */}
          <div className="md:hidden">
            <StickyStack>
              {depoimentos.map((d) => (
                <div
                  key={d.texto}
                  className="mx-auto max-w-xl rounded-2xl border border-gold/15 bg-[#181411] px-8 py-9 shadow-[0_34px_70px_rgba(0,0,0,0.5)]"
                >
                  <div className="mb-[14px] font-serif text-[52px] leading-[0.6] text-gold/40">
                    &ldquo;
                  </div>
                  <p className="m-0 mb-[22px] font-serif text-xl leading-[1.45] text-cream-italic italic">
                    {d.texto}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-px w-[34px] bg-gold/50" />
                    <span className="text-[11.5px] tracking-[0.16em] uppercase text-taupe">
                      {d.autor}
                    </span>
                  </div>
                </div>
              ))}
            </StickyStack>
          </div>

          {/* Desktop: side-by-side grid */}
          <div className="hidden gap-[26px] md:grid md:[grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
            {depoimentos.map((d) => (
              <Reveal key={d.texto}>
                <TiltCard max={10} className="h-full">
                  <div className="h-full rounded-2xl border border-gold/15 bg-[#181411]/80 px-7 py-8 transition-colors duration-300 hover:border-gold/35">
                    <div className="mb-[14px] font-serif text-[52px] leading-[0.6] text-gold/40 [transform:translateZ(36px)]">
                      &ldquo;
                    </div>
                    <p className="m-0 mb-[22px] font-serif text-xl leading-[1.45] text-cream-italic italic">
                      {d.texto}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="h-px w-[34px] bg-gold/50" />
                      <span className="text-[11.5px] tracking-[0.16em] uppercase text-taupe">
                        {d.autor}
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 mx-auto max-w-[980px] px-5 py-[clamp(80px,12vh,140px)] sm:px-16">
        <Reveal className="mb-[clamp(36px,5vw,54px)]">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2 className="m-0 font-serif text-[clamp(34px,5vw,58px)] font-light leading-[1.08] text-cream-bright">
            Antes de começar
          </h2>
        </Reveal>
        <Reveal>
          <FaqAccordion />
        </Reveal>
      </section>

      {/* Local */}
      <section
        id="local"
        className="relative z-10 mx-auto max-w-[1280px] px-5 py-[clamp(80px,12vh,140px)] sm:px-16"
      >
        <div className="grid items-center gap-x-16 gap-y-12 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          <Reveal>
            <Eyebrow>Espaço Terapêutico</Eyebrow>
            <h2 className="m-0 mb-[30px] font-serif text-[clamp(34px,5vw,58px)] font-light leading-[1.08] text-cream-bright">
              Base em Passo Fundo, atendimento em todo o Brasil
            </h2>
            <div className="mb-[34px] flex flex-col gap-[14px] text-[16.5px] leading-[1.6] text-body">
              <p className="m-0">R. Dorvalino Souza, 94 — Ivo Ferreira</p>
              <p className="m-0">Passo Fundo/RS · 99062-075</p>
              <p className="m-0">
                Sessões on-line por videochamada, com agendamento
              </p>
              <p className="m-0">(54) 99122-2522</p>
            </div>
            <div className="flex flex-wrap items-center gap-[26px]">
              <a
                href="https://www.google.com/maps/place/Sib%C3%A9ll%C3%BF+S%C3%A3lla+Espa%C3%A7o+Terapeutico"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-gold/50 px-[34px] py-[17px] text-[12.5px] leading-none tracking-[0.14em] uppercase text-gold transition-all duration-300 hover:-translate-y-[3px] hover:bg-gold/10 hover:text-gold-bright"
              >
                Traçar rota
              </a>
              <a
                href={waLink("Olá, Sibéllÿ! Gostaria de agendar uma sessão.")}
                target="_blank"
                rel="noopener"
                className="whitespace-nowrap border-b border-gold/50 pb-[5px] text-[12.5px] tracking-[0.14em] uppercase text-cream-dim transition-colors duration-300 hover:text-gold"
              >
                Agendar sessão
              </a>
            </div>
          </Reveal>

          <Reveal>
            <TiltCard max={7}>
              <div className="relative">
                <div className="relative aspect-[1.28/1] overflow-hidden rounded-2xl border border-gold/20 bg-[#14110F] shadow-[0_34px_80px_rgba(0,0,0,0.6)]">
                  <iframe
                    title="Mapa — Sibéllÿ Sãlla Espaço Terapêutico"
                    src="https://www.google.com/maps?q=R.%20Dorvalino%20Souza%2C%2094%2C%20Passo%20Fundo%20-%20RS&z=16&hl=pt-BR&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    style={{
                      filter:
                        "invert(.92) hue-rotate(185deg) saturate(.55) brightness(.95) contrast(.9)",
                    }}
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_0_1px_rgba(201,162,75,0.16)] [transform:translateZ(42px)]" />
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gold/15 bg-ink-deep px-5 pb-[50px] pt-[clamp(80px,12vh,130px)] sm:px-16">
        <div className="mx-auto max-w-[1280px]">
          <Reveal className="grid items-start gap-x-16 gap-y-10 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
            <div>
              <div className="font-serif text-[clamp(30px,4vw,44px)] leading-[1.1] text-cream-bright">
                Sibéllÿ Sãlla
              </div>
              <p className="my-3 text-[11px] tracking-[0.3em] uppercase text-gold">
                Espaço Terapêutico
              </p>
              <p className="m-0 max-w-[22em] font-serif text-[23px] leading-[1.45] text-cream-dim italic">
                Você não precisa carregar sozinha o que não começou em você.
              </p>
            </div>
            <div className="flex flex-col items-start gap-[18px]">
              <a
                href={waLink(
                  "Olá, Sibéllÿ! Quero dar o primeiro passo e agendar uma sessão."
                )}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-[34px] py-[17px] text-[12.5px] leading-none font-semibold tracking-[0.14em] uppercase text-[#120E06] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_22px_50px_rgba(201,162,75,0.3)]"
                style={{
                  background: "linear-gradient(140deg,#D8B460,#B98F3C)",
                }}
              >
                Falar no WhatsApp
              </a>
              <a
                href="https://instagram.com/sibellysallaterapias"
                target="_blank"
                rel="noopener"
                className="text-sm tracking-[0.06em] text-cream-dim hover:text-gold"
              >
                @sibellysallaterapias
              </a>
              <p className="m-0 text-[13.5px] leading-[1.7] text-taupe-dim">
                Atendimento on-line, em todo o Brasil.
                <br />
                Passo Fundo · RS
              </p>
            </div>
          </Reveal>
          <div className="mt-[clamp(50px,7vw,80px)] flex flex-wrap justify-between gap-[14px] border-t border-cream/10 pt-[26px]">
            <span className="text-xs text-footer-line">
              © 2026 Sibéllÿ Sãlla · Terapeuta Integrativa e Sistêmica
            </span>
            <span className="text-xs text-footer-line">
              ★★★★★ 5,0 · 14 avaliações no Google
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
