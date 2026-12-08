import { NextRequest, NextResponse } from "next/server";
import {
  getCollectionByHandle,
  getCollections,
  getProducts,
  getShopInfo,
} from "@/services/shopify";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "products";
  const collectionHandle = searchParams.get("collection")?.trim();
  const limitRaw = Number.parseInt(searchParams.get("limit") || "8", 10);
  const limit = Number.isNaN(limitRaw)
    ? 8
    : Math.min(Math.max(limitRaw, 1), 24);

  try {
    if (type === "shop") {
      const shop = await getShopInfo();
      return NextResponse.json({ shop });
    }

    if (type === "collections") {
      const collections = await getCollections(limit, 4);
      return NextResponse.json({ collections });
    }

    if (collectionHandle && collectionHandle !== "all") {
      const collection = await getCollectionByHandle(collectionHandle, limit);
      if (collection) {
        return NextResponse.json({
          collection: {
            id: collection.id,
            title: collection.title,
            handle: collection.handle,
          },
          products: collection.products,
        });
      }
    }

    const products = await getProducts(limit);
    return NextResponse.json({ products });
  } catch (error) {
    console.error("[API /shopify] Error:", error);
    return NextResponse.json(
      { error: "Unable to load Shopify data", products: [], collections: [] },
      { status: 500 },
    );
  }
}
