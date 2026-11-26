import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DevUpLogo } from "@/components/brand/DevUpLogo";

export const metadata = {
  title: "Termos de Uso",
};

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#07151D]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/">
            <DevUpLogo size="sm" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087CFF] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao início
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <h1 className="text-3xl font-extrabold text-[#06143B]">Termos de Uso</h1>
          <p className="mt-2 text-sm text-slate-500">
            Regras de utilização da plataforma Dev Up
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
            <section>
              <h2 className="text-lg font-bold text-[#06143B]">1. Uso da plataforma</h2>
              <p className="mt-2">
                A Dev Up oferece ferramentas para criação, edição e publicação de landing pages para
                pequenos negócios, prestadores de serviços e empreendedores. O usuário é responsável
                pelas informações, textos, imagens e links publicados em suas páginas.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#06143B]">2. Conteúdo publicado</h2>
              <p className="mt-2">
                É proibido utilizar a plataforma para divulgação de conteúdo ilícito, fraudulento,
                ofensivo ou que viole direitos de terceiros.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#06143B]">3. Responsabilidade da conta</h2>
              <p className="mt-2">
                Mantenha suas credenciais de acesso em sigilo. Em caso de perda de senha, utilize o
                fluxo de recuperação disponível na tela de login.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#06143B]">4. Disponibilidade</h2>
              <p className="mt-2">
                Você pode publicar, despublicar ou excluir suas páginas a qualquer momento pelo
                painel administrativo.
              </p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}

