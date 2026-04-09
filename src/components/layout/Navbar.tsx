import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const t = useTranslations("nav");

  const navItems = [
    { label: t("products"), href: "#products" },
    { label: t("about"), href: "#about" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="shrink-0">
          <Image
            src="/swissbeauty-logo.png"
            alt="SwissBeauty"
            width={120}
            height={36}
            priority
            className="object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-navy/70 hover:text-brand transition-colors tracking-wide"
            >
              {item.label}
            </a>
          ))}
          <LanguageSwitcher />
        </div>

        <MobileMenu items={navItems} />
      </nav>
    </header>
  );
}
