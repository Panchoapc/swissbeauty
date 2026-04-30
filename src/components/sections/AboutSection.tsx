import { useTranslations } from "next-intl";

const values = ["quality", "madeInChile", "care"] as const;

const icons: Record<(typeof values)[number], React.ReactNode> = {
  quality: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  madeInChile: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  care: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
};

export default function AboutSection() {
  const t = useTranslations("about");

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-navy mb-3">{t("title")}</h2>
          <p className="text-navy/50 text-lg mb-6">{t("subtitle")}</p>
          <p className="text-navy/70 leading-relaxed">{t("description")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((key) => (
            <div
              key={key}
              className="flex flex-col items-center text-center gap-4 p-8 rounded-2xl bg-gray-50 hover:bg-brand/5 transition-colors duration-300"
            >
              <span className="text-brand">{icons[key]}</span>
              <h3 className="text-lg font-semibold text-navy">
                {t(`values.${key}.title`)}
              </h3>
              <p className="text-sm text-navy/60 leading-relaxed">
                {t(`values.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
