export interface ProductDimensions {
  /** cm */
  width: number;
  /** cm */
  height: number;
  /** cm */
  length: number;
  /** grams */
  weight: number;
}

export interface Product {
  /** Used as i18n key under messages[locale].products */
  id: string;
  slug: string;
  unitCount: number;
  ean?: string;
  image: string;
  dimensions: ProductDimensions;
}
