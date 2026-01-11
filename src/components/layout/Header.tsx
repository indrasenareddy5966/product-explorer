import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <ShoppingBag className="h-6 w-6 text-blue-600" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                        ProductExplorer
                    </span>
                </Link>
                <nav className="flex items-center space-x-6 text-sm font-medium">
                    <Link
                        href="/"
                        className="transition-colors hover:text-blue-600 text-foreground/60"
                    >
                        Products
                    </Link>
                    <a
                        href="https://github.com/indrasenareddy5966"
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-blue-600 text-foreground/60 hidden sm:block"
                    >
                        GitHub
                    </a>
                </nav>
            </div>
        </header>
    );
}
