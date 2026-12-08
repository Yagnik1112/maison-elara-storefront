// Server-only Shopify Storefront API client.
// Never import this module from a "use client" component.

export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifyImage {
  id?: string | null;
  url: string;
  altText: string | null;
  width?: number | null;
  height?: number | null;
}

export interface ShopifyProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: ShopifyMoney;
  compareAtPrice: ShopifyMoney | null;
}

export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  availableForSale: boolean;
  productType: string;
  vendor: string;
  tags: string[];
  featuredImage: ShopifyImage | null;
  priceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  compareAtPriceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  variants: ShopifyProductVariant[];
}

export interface ShopifyCollection {
  id: string;
  title: string;
  handle: string;
  description: string;
  image: ShopifyImage | null;
  products: ShopifyProduct[];
}

export interface ShopifyShopInfo {
  name: string;
  description: string | null;
  primaryDomain: {
    url: string;
    host: string;
  };
}

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

const DEFAULT_API_VERSION = "2025-01";

function getShopifyConfig() {
  if (typeof window !== "undefined") {
    throw new Error("src/services/shopify.ts must only run on the server.");
  }

  const rawDomain = process.env.SHOPIFY_STORE_DOMAIN?.trim();
  const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
  const apiVersion =
    process.env.SHOPIFY_API_VERSION?.trim() || DEFAULT_API_VERSION;

  if (
    !rawDomain ||
    !accessToken ||
    accessToken === "your_shopify_storefront_access_token_here"
  ) {
    return null;
  }

  const domain = rawDomain.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  const isPrivateToken = accessToken.startsWith("shpat_");

  return {
    endpoint: `https://${domain}/api/${apiVersion}/graphql.json`,
    headers: {
      "Content-Type": "application/json",
      ...(isPrivateToken
        ? { "Shopify-Storefront-Private-Token": accessToken }
        : { "X-Shopify-Storefront-Access-Token": accessToken }),
    },
  };
}

async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T | null> {
  const config = getShopifyConfig();
  if (!config) {
    return null;
  }

  try {
    const response = await fetch(config.endpoint, {
      method: "POST",
      headers: config.headers,
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      console.error(
        `[Shopify] HTTP ${response.status} ${response.statusText}`,
      );
      return null;
    }

    const json = (await response.json()) as GraphQLResponse<T>;
    if (json.errors && json.errors.length > 0) {
      console.error("[Shopify] GraphQL errors:", json.errors);
    }

    return json.data ?? null;
  } catch (error) {
    console.error("[Shopify] Request failed:", error);
    return null;
  }
}

const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    title
    handle
    description
    availableForSale
    productType
    vendor
    tags
    featuredImage {
      id
      url
      altText
      width
      height
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

interface RawProductNode {
  id: string;
  title: string;
  handle: string;
  description: string;
  availableForSale: boolean;
  productType: string;
  vendor: string;
  tags: string[];
  featuredImage: ShopifyImage | null;
  priceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  compareAtPriceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  variants: {
    edges: Array<{ node: ShopifyProductVariant }>;
  };
}

function normalizeProduct(node: RawProductNode): ShopifyProduct {
  return {
    ...node,
    variants: node.variants?.edges?.map((e) => e.node) ?? [],
  };
}

export async function getShopInfo(): Promise<ShopifyShopInfo | null> {
  const data = await shopifyFetch<{ shop: ShopifyShopInfo }>(`
    query ShopInfo {
      shop {
        name
        description
        primaryDomain {
          url
          host
        }
      }
    }
  `);

  return data?.shop ?? null;
}

export async function getProducts(first = 8): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{
    products: { edges: Array<{ node: RawProductNode }> };
  }>(
    `
    ${PRODUCT_FRAGMENT}
    query GetProducts($first: Int!) {
      products(first: $first) {
        edges {
          node {
            ...ProductFields
          }
        }
      }
    }
  `,
    { first },
  );

  return data?.products?.edges?.map((e) => normalizeProduct(e.node)) ?? [];
}

export async function getCollections(
  first = 6,
  productsPerCollection = 8,
): Promise<ShopifyCollection[]> {
  const data = await shopifyFetch<{
    collections: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          handle: string;
          description: string;
          image: ShopifyImage | null;
          products: { edges: Array<{ node: RawProductNode }> };
        };
      }>;
    };
  }>(
    `
    ${PRODUCT_FRAGMENT}
    query GetCollections($first: Int!, $productsFirst: Int!) {
      collections(first: $first) {
        edges {
          node {
            id
            title
            handle
            description
            image {
              id
              url
              altText
              width
              height
            }
            products(first: $productsFirst) {
              edges {
                node {
                  ...ProductFields
                }
              }
            }
          }
        }
      }
    }
  `,
    { first, productsFirst: productsPerCollection },
  );

  return (
    data?.collections?.edges?.map((e) => ({
      id: e.node.id,
      title: e.node.title,
      handle: e.node.handle,
      description: e.node.description,
      image: e.node.image,
      products:
        e.node.products?.edges?.map((p) => normalizeProduct(p.node)) ?? [],
    })) ?? []
  );
}

export async function getCollectionByHandle(
  handle: string,
  first = 8,
): Promise<ShopifyCollection | null> {
  const data = await shopifyFetch<{
    collectionByHandle: {
      id: string;
      title: string;
      handle: string;
      description: string;
      image: ShopifyImage | null;
      products: { edges: Array<{ node: RawProductNode }> };
    } | null;
  }>(
    `
    ${PRODUCT_FRAGMENT}
    query GetCollectionByHandle($handle: String!, $first: Int!) {
      collectionByHandle(handle: $handle) {
        id
        title
        handle
        description
        image {
          id
          url
          altText
          width
          height
        }
        products(first: $first) {
          edges {
            node {
              ...ProductFields
            }
          }
        }
      }
    }
  `,
    { handle, first },
  );

  const col = data?.collectionByHandle;
  if (!col) return null;

  return {
    id: col.id,
    title: col.title,
    handle: col.handle,
    description: col.description,
    image: col.image,
    products: col.products?.edges?.map((p) => normalizeProduct(p.node)) ?? [],
  };
}

export function formatMoney(money: ShopifyMoney | null | undefined): string {
  if (!money) return "";
  const amount = Number.parseFloat(money.amount);
  if (Number.isNaN(amount)) return money.amount;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currencyCode || "USD",
  }).format(amount);
}
