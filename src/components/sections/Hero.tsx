import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="min-h-[calc(100vh-64px)] flex items-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center py-20 md:py-0">

        {/* Text */}
        <div className="flex flex-col gap-6">
          <h1 className="text-5xl lg:text-7xl font-bold text-navy leading-tight tracking-tight">
            {t("tagline")}
            <br />
            <span className="text-brand">{t("taglineAccent")}</span>
          </h1>
          <p className="text-lg text-navy/60 max-w-md leading-relaxed">
            {t("description")}
          </p>
          <a
            href="#products"
            className="inline-flex items-center bg-brand text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-brand-dark transition-colors w-fit"
          >
            {t("cta")}
          </a>
        </div>

        {/* Product image */}
        <div className="flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-80 h-80 bg-brand/8 rounded-full blur-3xl" />
            <Image
              src="/products/petalos80.png"
              alt="SwissBeauty — Pétalos desmaquillantes 80 unidades"
              width={420}
              height={420}
              priority
              className="relative object-contain drop-shadow-2xl mix-blend-multiply"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
