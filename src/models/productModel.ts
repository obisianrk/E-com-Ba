import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProduct extends Document {
  id: string;
  title: string;
  brand: string;
  badge?: string;
  description?: string;
  rating: number;
  reviews: number;
  price: number;
  mrp: number;
  discount: number;
  image: string;
  whatsInTheBox?: string[];
  specifications?: Record<string, string>;
  fitzdoDiscount?: number | string;
  subImages?: string[];
}

const ProductSchema = new Schema<IProduct>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    brand: { type: String, required: true },
    badge: { type: String },
    description: { type: String },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    price: { type: Number, required: true },
    mrp: { type: Number, required: true },
    discount: { type: Number, required: true },
    image: { type: String, required: true },
    whatsInTheBox: { type: [String], default: [] },
    specifications: {
      type: Map,
      of: String,
      default: {},
    },
    fitzdoDiscount: {
      type: Schema.Types.Mixed,
    },
    subImages: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
