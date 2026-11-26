import Link from "next/link";
import { DevUpLogo } from "@/components/brand/DevUpLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F7FB] px-4 text-center">
      <DevUpLogo size="lg" />
      <p className="mt-8 text-sm font-bold uppercase tracking-widest text-[#087CFF]">Erro 404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#06143B]">
        Página não encontrada
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        O endereço acessado não existe ou esta landing page ainda não foi publicada pelo
        proprietário.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-6 py-3 text-sm font-bold text-white shadow-md"
      >
        Voltar para a Dev Up
      </Link>
    </div>
  );
}

