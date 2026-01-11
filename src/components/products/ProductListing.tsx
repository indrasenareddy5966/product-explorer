"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types";
import { ProductGrid } from "./ProductGrid";
import { SearchInput } from "./SearchInput";
import { CategoryFilter } from "./CategoryFilter";
import { useSearchParams } from "next/navigation";
import { useFavorites } from "@/context/FavoritesContext";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductListingProps {
    initialProducts: Product[];
    categories: string[];
}

export function ProductListing({ initialProducts, categories }: ProductListingProps) {
    const searchParams = useSearchParams();
    const { isFavorite, favorites } = useFavorites();
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);

    const searchQuery = searchParams.get("search")?.toLowerCase() || "";
    const categoryQuery = searchParams.get("category");

    useEffect(() => {
        let result = initialProducts;

        // Filter by Category (already mostly handled by server if we fetched by category, but for "all" or direct navigations)
        // Actually, if we use server-side fetching for categories, `initialProducts` might already be filtered.
        // However, if we change category via client-side router, `page.tsx` re-runs and passes new `initialProducts`.
        // So we mainly strictly filter by Search and Favorites here.

        // BUT: If we rely on page.tsx to filter by category, we trust `initialProducts` is correct.
        // The only edge case is if we switch category, the parent component re-renders.

        // Filter by Search
        if (searchQuery) {
            result = result.filter((p) =>
                p.title.toLowerCase().includes(searchQuery)
            );
        }

        // Filter by Favorites
        if (showFavoritesOnly) {
            result = result.filter((p) => isFavorite(p.id));
        }

        setFilteredProducts(result);
    }, [initialProducts, searchQuery, showFavoritesOnly, isFavorite, favorites]); // Depend on favorites to auto-update view

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-lg border shadow-sm">
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <SearchInput />
                    <CategoryFilter categories={categories} />
                </div>

                <Button
                    variant={showFavoritesOnly ? "default" : "outline"}
                    onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    className="w-full md:w-auto gap-2"
                >
                    <Heart className={cn("h-4 w-4", showFavoritesOnly && "fill-current")} />
                    {showFavoritesOnly ? "Show All" : "Favorites Only"}
                </Button>
            </div>

            <div className="min-h-[400px]">
                <ProductGrid products={filteredProducts} />
            </div>
        </div>
    );
}
