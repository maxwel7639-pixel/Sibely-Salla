const WA_NUMBER = "5554991222522";

export const waLink = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export const servicos = [
  {
    nome: "Constelação Familiar e Sistêmica",
    desc: "Revela o padrão familiar que se repete em você e devolve cada peso a quem ele pertence.",
    image: "/images/sib-serv-1.webp",
  },
  {
    nome: "Mesa Quântica",
    desc: "Leitura e reequilíbrio do seu campo para desbloquear crenças de escassez, culpa e medo.",
    image: "/images/sib-serv-2.webp",
  },
  {
    nome: "IRT — Tecnologia Vibracional",
    desc: "Reequilibra o campo energético, desata bloqueios e restaura saúde física, mental e energética.",
    image: "/images/sib-serv-3.webp",
  },
  {
    nome: "Reiki e Cura Energética",
    desc: "Acalma o sistema nervoso, alivia ansiedade e devolve leveza quando tudo parece pesado.",
    image: "/images/sib-serv-4.webp",
  },
].map((s) => ({
  ...s,
  wa: waLink(`Olá, Sibéllÿ! Gostaria de agendar uma sessão de ${s.nome}.`),
}));

export const passos = [
  {
    n: "01",
    titulo: "Chame no WhatsApp",
    desc: "Me conte, com suas palavras, o que você está sentindo. Sem formulário, sem julgamento.",
  },
  {
    n: "02",
    titulo: "Agende seu horário",
    desc: "Escolhemos o dia e a hora. A sessão acontece por videochamada, onde você estiver.",
  },
  {
    n: "03",
    titulo: "Comece o processo",
    desc: "Identificamos o padrão de origem e começamos a desfazê-lo, no seu tempo.",
  },
];

export const depoimentos = [
  {
    texto: "Lugar aconchegante e acolhedor, serviços de excelência.",
    autor: "Avaliação no Google",
  },
  {
    texto: "Ótima terapeuta e pessoa querida demais.",
    autor: "Avaliação no Google",
  },
  {
    texto: "Muito bom, excelente profissional.",
    autor: "Avaliação no Google",
  },
];
