import { getCategories, getProducts } from "@/lib/api";
import { ProductListing } from "@/components/products/ProductListing";
import { Product } from "@/types";

interface HomeProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  // Parallel data fetching
  const categoriesData = getCategories();
  let productsData: Promise<Product[]>;

  const { category } = await searchParams;

  // If category is selected, filtering could ideally happen on server API if supported.
  // FakeStoreAPI supports /products/category/:category
  if (category && category !== "all") {
    // We define a helper inline or use the one we have.
    // Let's modify api.ts or just allow fetching all and filtering (API is small, 20 items usually)
    // Actually API is small enough to fetch all and filter client side, or fetch specific.
    // Let's try to be optimal.
    productsData = fetch(`https://fakestoreapi.com/products/category/${category}`).then(res => res.json());
  } else {
    productsData = getProducts();
  }

  const [categories, products] = await Promise.all([categoriesData, productsData]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Our Products</h1>
        <p className="text-gray-500">Explore our curated collection of premium items.</p>
      </div>

      <ProductListing initialProducts={products} categories={categories} />
    </div>
  );
}
