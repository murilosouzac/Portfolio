import { useEffect, useId, useRef } from "react";
import { useConsent } from "./useConsent";

export default function ConsentBanner() {
  const {
    enabled,
    status,
    accept,
    reject,
    isPreferencesOpen,
    closePreferences,
  } = useConsent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!isPreferencesOpen) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isPreferencesOpen]);

  if (!enabled) return null;

  const statusMessage =
    status === "granted"
      ? "Analytics aceito neste navegador."
      : status === "denied"
        ? "Analytics recusado neste navegador."
        : "Você ainda não escolheu.";

  return (
    <>
      {status === "unknown" && !isPreferencesOpen && (
        <section
          aria-label="Preferências de privacidade"
          className="fixed inset-x-3 bottom-3 z-[130] mx-auto max-h-[calc(100dvh-1.5rem)] w-auto max-w-3xl overflow-y-auto rounded-3xl border border-ink/15 bg-paper p-4 text-ink shadow-[0_20px_70px_rgb(17_18_20_/_0.32)] sm:bottom-5 sm:p-5"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-blue">privacidade // analytics</p>
              <h2 className="mt-1.5 text-lg leading-6 font-bold tracking-tight text-ink sm:text-xl">
                Posso medir a visita ao portfólio?
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Com sua permissão, uso Google Analytics 4 e Vercel Web Analytics
                para entender visitas, origens e cliques em projetos e contato.
                Nada é ativado antes de você aceitar.{" "}
                <a
                  href="/privacidade.html"
                  className="font-medium text-blue underline underline-offset-4 hover:text-ink"
                >
                  Política de privacidade
                </a>
                .
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row xl:flex-col">
              <button
                type="button"
                onClick={reject}
                className="btn btn-ink min-h-11 whitespace-nowrap"
              >
                Recusar
              </button>
              <button
                type="button"
                onClick={accept}
                className="btn btn-ink min-h-11 whitespace-nowrap"
              >
                Aceitar analytics
              </button>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={closePreferences}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePreferences();
        }}
        className="privacy-dialog m-auto max-h-[calc(100dvh-2rem)] w-[min(32rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl border border-ink/15 bg-paper p-0 text-ink shadow-[0_24px_80px_rgb(17_18_20_/_0.4)]"
      >
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-blue">privacidade // preferências</p>
              <h2
                id={titleId}
                className="mt-1.5 text-xl leading-7 font-bold tracking-tight text-ink"
              >
                Preferências de privacidade
              </h2>
            </div>
            <button
              type="button"
              onClick={closePreferences}
              aria-label="Fechar preferências de privacidade"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 text-lg leading-none text-muted transition-colors hover:border-ink hover:text-ink"
            >
              ×
            </button>
          </div>

          <p className="mt-3 text-sm leading-6 text-muted">
            O portfólio só ativa Google Analytics 4 e Vercel Web Analytics
            depois do seu aceite. Você pode recusar agora ou mudar de ideia
            quando quiser; a recusa não limita o acesso ao site.
          </p>

          <p
            role="status"
            className="mt-3 rounded-2xl border border-ink/10 bg-white/60 px-4 py-3 font-mono text-[0.68rem] leading-5 text-ink"
          >
            status: {statusMessage}
          </p>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={accept}
              className="btn btn-ink min-h-11 flex-1"
            >
              Aceitar analytics
            </button>
            <button
              type="button"
              onClick={reject}
              className="btn btn-ink min-h-11 flex-1"
            >
              Recusar analytics
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href="/privacidade.html"
              className="text-sm text-blue underline underline-offset-4 hover:text-ink"
            >
              Ler a política de privacidade
            </a>
            <button
              type="button"
              onClick={closePreferences}
              className="btn btn-outline min-h-11"
            >
              Fechar
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
