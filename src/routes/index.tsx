import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, LockKeyhole, Mail, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Entrar | Portal Promoboo" },
      { name: "description", content: "Acesse o Portal Promoboo." },
      { property: "og:title", content: "Entrar | Portal Promoboo" },
      { property: "og:description", content: "Acesse o Portal Promoboo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-10 text-foreground sm:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 -top-36 h-96 w-96 rounded-full bg-[radial-gradient(circle,oklch(0.6_0.2_5_/_14%),transparent_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-28 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,oklch(0.7_0.17_50_/_14%),transparent_68%)]" />

      <div className="relative grid w-full max-w-[980px] overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_20px_60px_-24px_oklch(0.42_0.15_340_/_30%)] md:min-h-[580px] md:grid-cols-[1fr_0.92fr]">
        <section className="relative flex flex-col justify-between overflow-hidden bg-[linear-gradient(110deg,oklch(0.42_0.15_340),oklch(0.6_0.2_5)_58%,oklch(0.7_0.17_50))] px-8 py-9 text-white sm:px-12 sm:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-16 h-72 w-72 rounded-full border-[30px] border-white/[0.09]" />
          <div className="relative flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="font-[var(--font-display)] text-lg font-extrabold tracking-tight">Promoboo</span>
          </div>

          <div className="relative my-12 md:my-0">
            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1.5 font-[var(--font-display)] text-xs font-bold tracking-wide text-white/95">
              PORTAL DO PARCEIRO
            </span>
            <h1 className="mt-6 max-w-md font-[var(--font-display)] text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl">
              Boas parcerias começam por aqui.
            </h1>
            <p className="mt-5 max-w-md border-l-4 border-white/70 pl-4 text-sm leading-6 text-white/90 sm:text-base">
              Acesse seu portal para acompanhar novidades e aproveitar sua parceria com a Promoboo.
            </p>
          </div>

          <p className="relative text-xs font-medium text-white/75">Seu espaço Promoboo, em um só lugar.</p>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-10 sm:py-12">
          <div className="w-full max-w-sm">
            <div className="mb-8">
              <p className="font-[var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-primary">Bem-vindo de volta</p>
              <h2 className="mt-2 font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">Entre na sua conta</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Use seus dados de acesso para continuar.</p>
            </div>

            <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
              <div className="space-y-2">
                <label htmlFor="email" className="font-[var(--font-display)] text-sm font-bold text-foreground">E-mail</label>
                <div className="relative">
                  <Mail aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="voce@empresa.com.br" className="h-11 w-full rounded-xl border border-input bg-secondary/40 pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[oklch(0.6_0.2_5)] focus:ring-2 focus:ring-[oklch(0.6_0.2_5_/_25%)]" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="password" className="font-[var(--font-display)] text-sm font-bold text-foreground">Senha</label>
                  <button type="button" className="font-[var(--font-display)] text-xs font-bold text-primary transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.6_0.2_5)] focus-visible:ring-offset-2">Esqueceu a senha?</button>
                </div>
                <div className="relative">
                  <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input id="password" name="password" type="password" autoComplete="current-password" placeholder="Digite sua senha" className="h-11 w-full rounded-xl border border-input bg-secondary/40 pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[oklch(0.6_0.2_5)] focus:ring-2 focus:ring-[oklch(0.6_0.2_5_/_25%)]" />
                </div>
              </div>

              <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(110deg,oklch(0.42_0.15_340),oklch(0.6_0.2_5)_58%,oklch(0.7_0.17_50))] px-4 font-[var(--font-display)] text-sm font-extrabold text-white shadow-[0_8px_20px_-8px_oklch(0.42_0.15_340_/_55%)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.6_0.2_5)] focus-visible:ring-offset-2">
                Entrar <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-7 text-center text-xs leading-5 text-muted-foreground">Esta é uma demonstração visual. O acesso ainda não está conectado à autenticação.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
