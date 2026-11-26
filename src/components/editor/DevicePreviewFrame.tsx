"use client";

import React, { useState } from "react";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import {
  BusinessInfo,
  LandingPageContent,
  LandingPageTheme,
  TemplateId,
} from "@/types/landing-page";
import { LandingPageRenderer } from "@/components/renderer/LandingPageRenderer";

export type ViewportMode = "desktop" | "tablet" | "mobile";

interface DevicePreviewFrameProps {
  templateId: TemplateId;
  slug: string;
  businessInfo: BusinessInfo;
  content: LandingPageContent;
  theme: LandingPageTheme;
  statusLabel?: string;
  heightClass?: string;
}

export function DevicePreviewFrame({
  templateId,
  slug,
  businessInfo,
  content,
  theme,
  statusLabel,
  heightClass = "h-[72vh]",
}: DevicePreviewFrameProps) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");

  const widthClass =
    viewport === "mobile"
      ? "max-w-[390px]"
      : viewport === "tablet"
        ? "max-w-[768px]"
        : "max-w-full";

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-inner">
      {/* Barra do navegador + seletor Desktop / Tablet / Celular */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="truncate rounded-lg bg-[#F4F7FB] px-3 py-1 font-mono text-xs text-slate-600">
            /p/{slug || "sua-pagina"}
          </span>
          {statusLabel && (
            <span className="hidden rounded-full bg-[#087CFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#087CFF] sm:inline">
              {statusLabel}
            </span>
          )}
        </div>

        <div
          className="inline-flex items-center rounded-xl border border-slate-200 bg-[#F4F7FB] p-1"
          role="group"
          aria-label="Modo de visualização por dispositivo"
        >
          {[
            { id: "desktop" as const, label: "Desktop", icon: Monitor },
            { id: "tablet" as const, label: "Tablet", icon: Tablet },
            { id: "mobile" as const, label: "Celular", icon: Smartphone },
          ].map((item) => {
            const Icon = item.icon;
            const active = viewport === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewport(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? "bg-white text-[#06143B] shadow-xs"
                    : "text-slate-500 hover:text-[#06143B]"
                }`}
                aria-pressed={active}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Área de pré-visualização responsiva */}
      <div className={`flex-1 overflow-y-auto p-3 sm:p-4 ${heightClass}`}>
        <div
          className={`mx-auto w-full overflow-hidden rounded-xl border border-slate-300/80 bg-white shadow-lg transition-all duration-300 ${widthClass}`}
        >
          <LandingPageRenderer
            templateId={templateId}
            slug={slug}
            businessInfo={businessInfo}
            content={content}
            theme={theme}
            isPreview
          />
        </div>
      </div>
    </div>
  );
}

