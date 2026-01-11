import { ArrowLeft } from "lucide-react";

export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-10">
            <div className="inline-flex items-center text-sm text-gray-400 mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Products
            </div>

            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 bg-white rounded-xl p-6 md:p-10 shadow-sm border">
                <div className="aspect-square md:aspect-auto md:h-[500px] bg-gray-100 rounded-lg animate-pulse" />

                <div className="flex flex-col space-y-6">
                    <div className="h-6 w-24 bg-gray-200 rounded-full animate-pulse" />
                    <div className="h-10 w-3/4 bg-gray-200 rounded animate-pulse" />
                    <div className="h-6 w-48 bg-gray-200 rounded animate-pulse" />
                    <div className="h-12 w-32 bg-gray-200 rounded animate-pulse" />
                    <div className="space-y-2">
                        <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                        <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                        <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse" />
                    </div>
                    <div className="mt-auto flex gap-4 pt-8">
                        <div className="h-12 w-full md:w-auto flex-1 bg-gray-200 rounded animate-pulse" />
                        <div className="h-12 w-full md:w-auto flex-1 bg-gray-200 rounded animate-pulse" />
                    </div>
                </div>
            </div>
        </div>
    );
}
