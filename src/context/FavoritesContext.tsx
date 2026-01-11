"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface FavoritesContextType {
    favorites: number[];
    addToFavorites: (id: number) => void;
    removeFromFavorites: (id: number) => void;
    isFavorite: (id: number) => boolean;
    toggleFavorite: (id: number) => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const [favorites, setFavorites] = useState<number[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Load favorites from localStorage on mount
        const stored = localStorage.getItem("favorites");
        if (stored) {
            try {
                setFavorites(JSON.parse(stored));
            } catch (error) {
                console.error("Failed to parse favorites from localStorage", error);
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        // Save favorites to localStorage whenever they change
        if (isLoaded) {
            localStorage.setItem("favorites", JSON.stringify(favorites));
        }
    }, [favorites, isLoaded]);

    const addToFavorites = (id: number) => {
        setFavorites((prev) => {
            if (!prev.includes(id)) {
                return [...prev, id];
            }
            return prev;
        });
    };

    const removeFromFavorites = (id: number) => {
        setFavorites((prev) => prev.filter((favId) => favId !== id));
    };

    const toggleFavorite = (id: number) => {
        if (favorites.includes(id)) {
            removeFromFavorites(id);
        } else {
            addToFavorites(id);
        }
    };

    const isFavorite = (id: number) => favorites.includes(id);

    return (
        <FavoritesContext.Provider
            value={{ favorites, addToFavorites, removeFromFavorites, isFavorite, toggleFavorite }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error("useFavorites must be used within a FavoritesProvider");
    }
    return context;
}
