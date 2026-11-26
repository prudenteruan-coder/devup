"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  Inbox,
  UserCog,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { DevUpLogo } from "@/components/brand/DevUpLogo";

interface DashboardShellProps {
  user: {
    name: string;
    email: string;
    companyName: string | null;
  };
  unreadLeadsCount: number;
  children: React.ReactNode;
}

export function DashboardShell({
  user,
  unreadLeadsCount,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // No editor visual em tela dividida, escondemos a barra lateral fixa para dar máximo espaço ao editor + pré-visualização.
  const isFullWidthEditor = pathname.includes("/editar");

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/entrar");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  if (isFullWidthEditor) {
    return <div className="min-h-screen bg-[#F4F7FB]">{children}</div>;
  }

  const navItems = [
    {
      href: "/dashboard",
      label: "Minhas páginas",
      icon: LayoutDashboard,
      active: pathname === "/dashboard",
    },
    {
      href: "/dashboard/nova",
      label: "Criar nova página",
      icon: PlusCircle,
      active: pathname === "/dashboard/nova",
    },
    {
      href: "/dashboard/contatos",
      label: "Contatos recebidos",
      icon: Inbox,
      active: pathname.startsWith("/dashboard/contatos"),
      badge: unreadLeadsCount > 0 ? unreadLeadsCount : undefined,
    },
    {
      href: "/dashboard/conta",
      label: "Minha conta",
      icon: UserCog,
      active: pathname.startsWith("/dashboard/conta"),
    },
  ];

  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#07151D] lg:flex">
      {/* Barra lateral desktop */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-[#06143B] p-5 text-white lg:flex">
        <div>
          <Link href="/dashboard" className="block px-1">
            <DevUpLogo variant="light" size="md" />
          </Link>

          <nav className="mt-8 space-y-1.5" aria-label="Menu do painel">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    item.active
                      ? "bg-gradient-to-r from-[#087CFF] to-[#00C4D6] text-white shadow-md shadow-[#087CFF]/30"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-[#00D9E8] px-2 py-0.5 text-[11px] font-bold text-[#06143B]">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
            <p className="font-semibold text-white">Precisa de inspiração?</p>
            <p className="mt-1 leading-relaxed text-slate-300">
              Use o criador guiado com sugestões automáticas de textos para publicar em minutos.
            </p>
            <Link
              href="/"
              className="mt-3 inline-flex items-center gap-1 font-semibold text-[#00D9E8] hover:underline"
            >
              Ver página inicial
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center gap-3 px-1">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#087CFF] to-[#00D9E8] text-xs font-bold text-[#06143B]">
              {initials || "DU"}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{user.name}</p>
              <p className="truncate text-xs text-slate-400">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/15"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            {loggingOut ? "Saindo..." : "Sair da conta"}
          </button>
        </div>
      </aside>

      {/* Cabeçalho mobile */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-[#06143B] px-4 py-3 text-white lg:hidden">
        <Link href="/dashboard">
          <DevUpLogo variant="light" size="sm" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-lg border border-white/15 p-2 text-white"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu mobile drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-[#06143B] px-4 pb-5 pt-2 text-white lg:hidden">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    item.active ? "bg-[#087CFF] text-white" : "text-slate-200 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-[#00D9E8] px-2 py-0.5 text-xs font-bold text-[#06143B]">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white"
          >
            <LogOut className="h-4 w-4" />
            Sair da conta
          </button>
        </div>
      )}

      {/* Área principal */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}

