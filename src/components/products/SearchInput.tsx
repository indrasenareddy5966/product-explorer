"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export function SearchInput() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(searchParams.get("search") || "");

    // Debounce search
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString());
            if (query) {
                params.set("search", query);
            } else {
                params.delete("search");
            }
            router.push("/?" + params.toString());
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [query, router, searchParams]);

    return (
        <div className="relative w-full md:w-[300px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input
                type="search"
                placeholder="Search products..."
                className="pl-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>
    );
}
