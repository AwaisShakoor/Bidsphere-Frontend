import type { ItemCondition } from "@/enums/itemCondition";
import type { ShippingType } from "@/enums/shippingType";
import type { Auction } from "@/services/types/AuctionServicesTypes";
import type { Category } from "@/services/types/CategoryServicesTypes";

export type ItemImage = {
  id: string;
  itemId: string;
  cloudinaryPublicId: string;
  url: string;
  fileSize: number;
  mimeType: string;
  sortOrder: number;
  uploadedAt: string;
};

export type ItemWinner = {
  id: string;
  firstName: string;
  lastName: string;
};

export type Item = {
  id: string;
  sellerId: string;
  auctionId: string;
  winnerId: string | null;
  winner?: ItemWinner | null;
  startingPrice: string;
  reservePrice: string | null;
  shippingType: ShippingType;
  shippingCost: string | null;
  shippingEstimatedDays: number | null;
  currentBid: string | null;
  categoryId: string;
  title: string;
  description: string;
  itemCondition: ItemCondition;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  images: ItemImage[];
};

export type CreateItemRequest = {
  title: string;
  description: string;
  categoryId: string;
  itemCondition: ItemCondition;
  startingPrice: number;
  reservePrice?: number | null;
  shippingType: ShippingType;
  shippingCost?: number | null;
  shippingEstimatedDays?: number | null;
  images: File[];
};

export type UpdateItemRequest = {
  title: string;
  description: string;
  categoryId: string;
  itemCondition: ItemCondition;
  startingPrice: number;
  reservePrice?: number | null;
  shippingType: ShippingType;
  shippingCost?: number | null;
  shippingEstimatedDays?: number | null;
  images?: File[];
  removeImageIds?: string[];
};

export type CreateItemResponse = {
  message: string;
  item: Item;
};

export type UpdateItemResponse = {
  message: string;
  item: Item;
};

export type DeleteItemResponse = {
  message: string;
  item: Item;
};

export type ItemsResponse = {
  message: string;
  items: Item[];
};

export type CategoryItemsResponse = {
  message: string;
  data?: Item[];
  items?: Item[];
};

export type ItemResponse = {
  message: string;
  item: Item;
};

export type PublicItemPayment = {
  id: string;
  status: string;
  paidAt: string | null;
  paymentDeadline: string;
  deliveryStatus?: string | null;
  shippedAt?: string | null;
  trackingNote?: string | null;
  refundable?: boolean;
  refundRequestedAt?: string | null;
  refundRequestReason?: string | null;
};

/** Public marketplace list/detail payload */
export type PublicItem = {
  id: string;
  title: string;
  description: string;
  startingPrice: string;
  reservePrice: string | null;
  currentBid: string | null;
  seller?: Pick<ItemWinner, "id" | "firstName" | "lastName"> | null;
  winnerId: string | null;
  winner?: ItemWinner | null;
  itemCondition: ItemCondition;
  shippingType: ShippingType;
  shippingCost: string | null;
  shippingEstimatedDays: number | null;
  viewCount: number;
  watching?: number;
  category: Category;
  images: Pick<ItemImage, "id" | "url">[];
  auction: Pick<Auction, "id" | "title" | "status" | "startTime" | "endTime">;
  payment?: PublicItemPayment | null;
};

export type PublicItemsResponse = {
  message: string;
  items: PublicItem[];
};

export type PublicItemResponse = {
  message: string;
  item: PublicItem;
};
