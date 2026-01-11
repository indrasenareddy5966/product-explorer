"use client";

import { useFavorites } from "@/context/FavoritesContext";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface AddToFavoritesButtonProps {
    productId: number;
    className?: string;
    showText?: boolean;
}

export function AddToFavoritesButton({ productId, className, showText = false }: AddToFavoritesButtonProps) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(productId);

    return (
        <Button
            variant={favorite ? "secondary" : "outline"}
            size={showText ? "lg" : "icon"}
            className={cn("gap-2", className)}
            onClick={() => toggleFavorite(productId)}
        >
            <Heart className={cn("h-5 w-5 transition-colors", favorite && "fill-red-500 text-red-500")} />
            {showText && (favorite ? "Saved to Favorites" : "Add to Favorites")}
        </Button>
    );
}
