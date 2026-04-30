import { useTranslations } from "next-intl";
import { products } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

export default function ProductsSection() {
  const t = useTranslations("productsSection");

  return (
    <section id="products" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy mb-3">{t("title")}</h2>
          <p className="text-navy/50 text-lg">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
