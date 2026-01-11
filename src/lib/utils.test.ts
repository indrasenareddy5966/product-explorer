import { formatPrice } from "./utils";

describe("formatPrice", () => {
    it("formats currency correctly in INR", () => {
        const price = 100;
        // 100 * 85 = 8500
        const formatted = formatPrice(price);
        expect(formatted).toMatch(/₹/);
        expect(formatted).toMatch(/8,500/);
    });
});
