import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const t = useTranslations("products");
  const rawFeatures = t.raw(`${product.id}.features`);
  const features = Array.isArray(rawFeatures) ? (rawFeatures as string[]) : [];

  return (
    <article className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="relative bg-gray-50 h-52">
        <Image
          src={product.image}
          alt={t(`${product.id}.name`)}
          fill
          className="object-contain mix-blend-multiply p-8"
        />
      </div>

      <div className="flex flex-col gap-4 p-6 flex-1">
        <div>
          <p className="text-xs font-medium text-brand uppercase tracking-widest mb-1">
            {t(`${product.id}.subtitle`)}
          </p>
          <h3 className="text-xl font-semibold text-navy">
            {t(`${product.id}.name`)}
          </h3>
        </div>

        <p className="text-sm text-navy/60 leading-relaxed">
          {t(`${product.id}.description`)}
        </p>

        <ul className="flex flex-col gap-2 mt-auto pt-4 border-t border-gray-100">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-navy/70">
              <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
