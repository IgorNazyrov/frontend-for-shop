export interface Product {
  id: number;
  title: string;
  description?: string;
  price: number;
  category?: string;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  tags?: string[];
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  reviews?: {
    rating?: number;
    comment?: string;
    date?: string;
    reviewerName?: string;
    reviewerEmail?: string;
  }[];
  returnPolicy?: string;
  minimumOrderQuantity?: number;
  meta?: {
    createdAt?: string;
    updatedAt?: string;
    barcode?: string;
    qrCode?: string;
  };
  images?: string[];
  thumbnail?: string;
  reviewscount?: number;
}

export interface NotFullProduct {
  product_id: number;
  product_title: string;
  product_price: number;
  product_category?: string;
  product_rating?: number;
  product_images?: string[];
  product_thumbnail?: string;
  product_discount_percentage?: string;
  reviewscount?: number;
}
