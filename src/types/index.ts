export interface ProductDimensions {
  /** Width in centimeters */
  width: number;
  /** Height in centimeters */
  height: number;
  /** Length in centimeters */
  length: number;
  /** Approximate weight in grams */
  weight: number;
}

export interface Product {
  /** Unique identifier — used as i18n key in messages/[locale].json under "products" */
  id: string;
  /** URL-safe slug for routing */
  slug: string;
  /** Number of units per package */
  unitCount: number;
  /** EAN-13 barcode */
  ean: string;
  /** Path to product image relative to /public */
  image: string;
  /** Physical dimensions of the retail package */
  dimensions: ProductDimensions;
}
