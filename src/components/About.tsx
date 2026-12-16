import { SectionHead } from "./system";
import { profile, timeline, toolchain } from "../data/portfolio";

function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <p
        aria-hidden="true"
        className="absolute top-1/2 -left-9 hidden -translate-y-1/2 rotate-180 font-mono text-[0.62rem] tracking-[0.32em] text-faint uppercase [writing-mode:vertical-rl] xl:block"
      >
        meu caminho até aqui
      </p>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          index="03"
          path="sobre"
          title="Sobre mim"
          blurb="Um pouco sobre o que estudo, os projetos que faço e as experiências que tive até aqui."
        />

        <div className="mt-12 grid gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
          {/* README.md renderizado */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-line">
              {/* aba do arquivo */}
              <p className="border-b border-line bg-panel px-4 py-2 font-mono text-[0.7rem] text-faint">
                <span className="text-signal">~/sobre</span>/perfil
              </p>

              {/* bloco de metadados */}
              <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-b border-line px-4 py-3.5 font-mono text-[0.7rem]">
                <dt className="text-faint">nome:</dt>
                <dd className="text-dim">Murilo de Souza Cândido</dd>
                <dt className="text-faint">localização:</dt>
                <dd className="text-dim">Paraná, Brasil — UTC−3</dd>
                <dt className="text-faint">atualmente:</dt>
                <dd className="text-ok">{profile.status}</dd>
                <dt className="text-faint">idioma:</dt>
                <dd className="text-dim">Inglês avançado</dd>
                <dt className="text-faint">interesses:</dt>
                <dd className="text-dim">Linux · software livre</dd>
              </dl>

              {/* corpo do README */}
              <div className="px-4 py-5">
                <p className="text-sm leading-7 font-light text-dim sm:text-base sm:leading-8">
                  Sou estudante de desenvolvimento web e gosto de aprender
                  fazendo. Nos meus projetos, procuro entender como cada parte
                  se conecta, da interface ao banco de dados.
                </p>
                <p className="mt-4 text-sm leading-7 font-light text-dim sm:text-base sm:leading-8">
                  Tenho interesse em Linux e software livre. Também acompanho
                  projetos abertos e contribuo com a comunidade.
                </p>
                <p className="mt-4 text-sm leading-7 font-light text-dim sm:text-base sm:leading-8">
                  Estudo Técnico em Informática para Web no IFPR e curso
                  disciplinas de Sistemas para Internet na UTFPR como aluno
                  especial. Nas aulas, tenho contato com Bash e C, organização
                  de computadores e segurança. Também desenvolvo projetos
                  próprios para praticar.
                </p>
              </div>
            </div>

            {/* âncora da stack */}
            <div id="stack" className="mt-10 scroll-mt-24">
              <p className="font-mono text-[0.7rem] text-faint">
                Tecnologias e ferramentas
              </p>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {toolchain.map((g) => (
                  <div key={g.group}>
                    <h3 className="mono-label text-ink">{g.group}</h3>
                    <ul className="mt-3 space-y-1.5">
                      {g.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 font-mono text-xs text-dim transition-colors hover:text-ink"
                        >
                          <span aria-hidden="true" className="text-signal/60">
                            ▪
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CHANGELOG.md — o protagonista */}
          <div>
            <p
              aria-hidden="true"
              className="mb-4 font-mono text-[0.7rem] text-faint"
            >
              Formação e experiências
            </p>

            <ol className="relative border-l border-line pl-7 sm:pl-9">
              {timeline.map((t) => {
                const isCurrent = t.current === true;
                return (
                  <li key={t.version} className="relative pb-11 last:pb-0">
                    {/* nó do grafo */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-3 -left-[35px] flex size-[13px] items-center justify-center rounded-full border border-line bg-shell text-[8px] sm:-left-[43px] ${
                        isCurrent ? "text-signal" : "text-faint"
                      }`}
                    >
                      *
                    </span>

                    <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span
                        className={`font-mono text-3xl font-semibold tracking-tight sm:text-4xl ${
                          isCurrent
                            ? "text-signal"
                            : "text-ink"
                        }`}
                      >
                        {t.version}
                      </span>
                      {isCurrent && (
                        <span className="rounded-full border border-signal/40 px-2 py-0.5 font-mono text-[0.62rem] tracking-[0.14em] text-signal uppercase">
                          atualmente
                        </span>
                      )}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                      {t.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-7 font-light text-dim">
                      {t.text}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
