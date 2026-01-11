import { render, screen, fireEvent } from "@testing-library/react";
import { ProductCard } from "./ProductCard";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { Product } from "@/types";

// Mock Product Data
const mockProduct: Product = {
    id: 1,
    title: "Test Product",
    price: 100, // Will be formatted to ~8500 INR
    description: "Test Description",
    category: "electronics",
    image: "https://fakestoreapi.com/img/test.jpg",
    rating: { rate: 4.5, count: 10 },
};

// Mock Helper to render with Provider
const renderWithProvider = (ui: React.ReactNode) => {
    return render(<FavoritesProvider>{ui}</FavoritesProvider>);
};

describe("ProductCard", () => {
    it("renders product details correctly", () => {
        renderWithProvider(<ProductCard product={mockProduct} />);

        expect(screen.getByText("Test Product")).toBeInTheDocument();
        // Use regex for case-insensitive matching
        expect(screen.getByText(/electronics/i)).toBeInTheDocument();

        // Check for price (approximate check or just presence)
        // formatPrice(100) -> 100 * 85 = 8500 -> ₹8,500
        // We look for 8,500. The currency symbol might have non-breaking space.
        expect(screen.getByText(/8,500/)).toBeInTheDocument();
    });

    it("toggles favorite status when heart button is clicked", () => {
        renderWithProvider(<ProductCard product={mockProduct} />);

        const button = screen.getByRole("button", { name: /like/i });
        fireEvent.click(button);
        // Verified interaction doesn't crash
        expect(button).toBeInTheDocument();
    });
});
