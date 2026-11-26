import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DevUpLogo } from "@/components/brand/DevUpLogo";

export const metadata = {
  title: "Política de Privacidade",
};

export default function PrivacidadePage() {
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
          <h1 className="text-3xl font-extrabold text-[#06143B]">Política de Privacidade</h1>
          <p className="mt-2 text-sm text-slate-500">
            Conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
            <section>
              <h2 className="text-lg font-bold text-[#06143B]">1. Dados coletados</h2>
              <p className="mt-2">
                A plataforma Dev Up coleta apenas os dados necessários para criação de conta,
                autenticação segura e funcionamento das landing pages criadas pelos usuários: nome,
                e-mail, senha (armazenada com hash criptográfico seguro), informações comerciais
                informadas voluntariamente pelo empreendedor e mensagens enviadas pelos visitantes
                através dos formulários de contato.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#06143B]">2. Finalidade e controle de acesso</h2>
              <p className="mt-2">
                As landing pages privadas e os contatos recebidos pertencem exclusivamente à conta
                do usuário criador. Nenhum outro usuário da plataforma tem acesso aos seus rascunhos
                ou leads recebidos.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#06143B]">3. Segurança e armazenamento</h2>
              <p className="mt-2">
                Utilizamos cookies HTTP-only assinados, validação no servidor, proteção contra
                injeção de scripts (XSS) e mecanismos anti-spam para proteger dados pessoais contra
                acessos não autorizados.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#06143B]">4. Direitos do titular</h2>
              <p className="mt-2">
                Você pode atualizar seus dados cadastrais diretamente nas configurações da conta,
                retirar páginas do ar a qualquer momento ou excluir páginas e contatos armazenados.
              </p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}

