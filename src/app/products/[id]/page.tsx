import { getProduct } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AddToFavoritesButton } from "@/components/products/AddToFavoritesButton";
import { formatPrice } from "@/lib/utils";

interface ProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;
    let product;
    try {
        product = await getProduct(id);
    } catch (error) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-2xl font-bold text-red-500 mb-4">Product Not Found</h1>
                <Link href="/">
                    <Button>Back to Products</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-10">
            <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-600 mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Products
            </Link>

            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 bg-white rounded-xl p-6 md:p-10 shadow-sm border">
                {/* Image Section */}
                <div className="relative aspect-square md:aspect-auto md:h-[500px] flex items-center justify-center bg-gray-50 rounded-lg p-8">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain mix-blend-multiply"
                        priority
                    />
                </div>

                {/* Details Section */}
                <div className="flex flex-col">
                    <div className="mb-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wide">
                            {product.category}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        {product.title}
                    </h1>

                    <div className="flex items-center space-x-4 mb-6">
                        <div className="flex items-center text-yellow-500">
                            <Star className="h-5 w-5 fill-current" />
                            <span className="ml-1 font-medium text-gray-900">{product.rating.rate}</span>
                            <span className="ml-1 text-gray-500">({product.rating.count} reviews)</span>
                        </div>
                        <div className="h-6 w-px bg-gray-200" />
                        <span className="text-green-600 font-medium">In Stock</span>
                    </div>

                    <div className="text-4xl font-bold text-gray-900 mb-8">
                        {formatPrice(product.price)}
                    </div>

                    <div className="prose prose-gray max-w-none mb-8 text-gray-600 leading-relaxed">
                        {product.description}
                    </div>

                    <div className="mt-auto flex gap-4">
                        <AddToFavoritesButton productId={product.id} className="w-full md:w-auto" showText />
                        <Button size="lg" className="w-full md:w-auto flex-1">
                            Add to Cart
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
