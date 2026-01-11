"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Product } from "@/types";
import { useFavorites } from "@/context/FavoritesContext";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(product.id);

    return (
        <div className="group relative border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white flex flex-col h-full">
            <div className="relative aspect-square w-full overflow-hidden bg-gray-100 p-4">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                />
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 rounded-full bg-white/80 hover:bg-white shadow-sm z-10"
                    onClick={(e) => {
                        e.preventDefault();
                        toggleFavorite(product.id);
                    }}
                >
                    <Heart
                        className={cn(
                            "h-5 w-5 transition-colors",
                            favorite ? "fill-red-500 text-red-500" : "text-gray-500"
                        )}
                    />
                    <span className="sr-only">Like</span>
                </Button>
            </div>
            <div className="flex flex-col flex-1 p-4">
                <Link href={`/products/${product.id}`} className="hover:underline flex-1">
                    <h3 className="font-semibold text-lg line-clamp-2 mb-1" title={product.title}>
                        {product.title}
                    </h3>
                </Link>
                <p className="text-sm text-gray-500 capitalize mb-2">{product.category}</p>
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold">{formatPrice(product.price)}</span>
                    <div className="flex items-center text-sm text-yellow-500">
                        ★ {product.rating.rate} <span className="text-gray-400 ml-1">({product.rating.count})</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
