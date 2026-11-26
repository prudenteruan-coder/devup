"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Inbox,
  Mail,
  Phone,
  CheckCheck,
  Trash2,
  MessageCircle,
  Filter,
} from "lucide-react";
import { buildWhatsAppLink } from "@/lib/slug";

interface LeadItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
  landingPage: {
    id: string;
    name: string;
    slug: string;
  };
}

interface ContactsInboxClientProps {
  initialLeads: LeadItem[];
  pages: Array<{ id: string; name: string }>;
}

export function ContactsInboxClient({
  initialLeads,
  pages,
}: ContactsInboxClientProps) {
  const router = useRouter();
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [filterPageId, setFilterPageId] = useState<string>("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered =
    filterPageId === "all"
      ? leads
      : leads.filter((l) => l.landingPage.id === filterPageId);

  async function toggleRead(lead: LeadItem) {
    setBusyId(lead.id);
    try {
      const res = await fetch(`/api/leads/${lead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: !lead.isRead }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((item) =>
            item.id === lead.id ? { ...item, isRead: !lead.isRead } : item
          )
        );
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  async function deleteLead(lead: LeadItem) {
    setBusyId(lead.id);
    try {
      const res = await fetch(`/api/leads/${lead.id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads((prev) => prev.filter((item) => item.id !== lead.id));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-[#06143B]">Contatos recebidos</h1>
          <p className="mt-1 text-sm text-slate-600">
            Mensagens enviadas pelos formulários das suas landing pages publicadas.
          </p>
        </div>

        {pages.length > 0 && (
          <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#06143B]">
            <Filter className="h-3.5 w-3.5 text-[#087CFF]" />
            <select
              value={filterPageId}
              onChange={(e) => setFilterPageId(e.target.value)}
              className="bg-transparent outline-none"
            >
              <option value="all">Todas as páginas ({leads.length})</option>
              {pages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <Inbox className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-4 text-lg font-bold text-[#06143B]">
            Nenhum contato recebido ainda
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
            Assim que visitantes preencherem o formulário de contato em suas landing pages
            publicadas, as mensagens aparecerão aqui com segurança.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lead) => {
            const waLink = buildWhatsAppLink(
              lead.phone,
              `Olá ${lead.name}, recebemos sua mensagem através da nossa página!`
            );
            return (
              <article
                key={lead.id}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition ${
                  lead.isRead ? "border-slate-200" : "border-[#087CFF] ring-1 ring-[#087CFF]/20"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#06143B]">{lead.name}</h3>
                      {!lead.isRead && (
                        <span className="rounded-full bg-[#087CFF] px-2 py-0.5 text-[10px] font-bold text-white">
                          Novo
                        </span>
                      )}
                      <span className="rounded-full bg-[#F4F7FB] px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                        Página: {lead.landingPage.name}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5 text-[#087CFF]" />
                        {lead.email}
                      </span>
                      {lead.phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-[#087CFF]" />
                          {lead.phone}
                        </span>
                      )}
                      <span className="text-slate-400">
                        {new Date(lead.createdAt).toLocaleString("pt-BR")}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${lead.email}`}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#06143B] hover:bg-[#F4F7FB]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Responder e-mail
                    </a>
                    {waLink && (
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#15803D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    )}
                    <button
                      type="button"
                      disabled={busyId === lead.id}
                      onClick={() => toggleRead(lead)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-[#F4F7FB]"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      {lead.isRead ? "Marcar não lida" : "Marcar lida"}
                    </button>
                    <button
                      type="button"
                      disabled={busyId === lead.id}
                      onClick={() => deleteLead(lead)}
                      className="rounded-xl border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      aria-label={`Excluir mensagem de ${lead.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <p className="mt-4 whitespace-pre-line rounded-xl bg-[#F4F7FB] p-4 text-sm leading-relaxed text-slate-700">
                  {lead.message}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

