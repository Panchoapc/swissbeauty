"use client";

import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-2xl font-bold tracking-tight">SwissBeauty</span>
            <span className="text-brand text-sm font-medium">{t("tagline")}</span>
            <span className="text-white/40 text-xs mt-2">{t("madeIn")}</span>
          </div>

          {/* Nav links */}
          <nav className="flex gap-8">
            <a
              href="#products"
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              {t("nav.products")}
            </a>
            <a
              href="#about"
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              {t("nav.about")}
            </a>
          </nav>

        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center md:text-left">
          <p className="text-xs text-white/30">
            {t("copyright", { year })}
          </p>
        </div>
      </div>
    </footer>
  );
}
