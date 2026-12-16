import { SectionHead } from "./system";

const topics = [
  {
    name: "React",
    stage: "praticando",
    text: "Pratico componentes, estado e composição enquanto crio interfaces.",
  },
  {
    name: "TypeScript",
    stage: "estudando",
    text: "Uso tipos para descrever dados e deixar o código mais fácil de entender e manter.",
  },
  {
    name: "Node.js",
    stage: "explorando",
    text: "Estudo como criar APIs, validar dados e conectar serviços no servidor.",
  },
  {
    name: "Angular",
    stage: "estudando",
    text: "Estou conhecendo a estrutura do framework e praticando com componentes e serviços.",
  },
];

function Learning() {
  return (
    <section id="aprendizado" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          index="04"
          path="aprendizado"
          title="O que estou estudando"
          blurb="Tecnologias que estudo e pratico em projetos próprios."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {topics.map((topic) => (
            <article
              key={topic.name}
              className="border border-line bg-panel/60 p-5 transition-colors hover:border-line-strong sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-semibold tracking-tight text-ink">
                  {topic.name}
                </h3>
                <span className="font-mono text-[0.65rem] tracking-[0.14em] text-signal uppercase">
                  {topic.stage}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 font-light text-dim">
                {topic.text}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 border-l-2 border-signal/50 pl-4 font-mono text-xs leading-6 text-dim">
          Ainda estou aprendendo essas tecnologias. Aqui compartilho o que
          estudo e pratico nos meus projetos.
        </p>
      </div>
    </section>
  );
}

export default Learning;
