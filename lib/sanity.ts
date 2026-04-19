import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "l9r7bqm0",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

export async function getCategories() {
  return await client.fetch(`
    *[_type == "category"]{
      _id,
      title,
      slug,
      "products": *[_type == "product" && references(^._id)]{
        _id,
        name,
        images[]{
          asset
        }
      }
    }
  `);
}

export async function getProductsByCategory(slug: string) {
  return await client.fetch(`
    *[_type == "category" && slug.current == $slug][0]{
      title,
      "products": *[_type == "product" && references(^._id)]{
        _id,
        name,
        price,
        images
      }
    }
  `, { slug });
}

export async function getProductById(id: string) {
  return await client.fetch(
    `
    *[_type == "product" && _id == $id][0]{
      _id,
      name,
      price,
      images[]{
        asset
      },
      category->{
        title,
        slug,
        sizes,
        sizeChart{
          asset
        }
      }
    }
    `,
    { id }
  );
}