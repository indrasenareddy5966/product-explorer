export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col space-y-4 mb-8">
                <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-64 bg-gray-200 rounded animate-pulse" />
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="h-10 w-full md:w-[300px] bg-gray-200 rounded animate-pulse" />
                <div className="h-10 w-full md:w-[200px] bg-gray-200 rounded animate-pulse" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="border rounded-lg overflow-hidden h-full flex flex-col bg-white">
                        <div className="aspect-square bg-gray-100 animate-pulse" />
                        <div className="p-4 space-y-3 flex-1">
                            <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse" />
                            <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse" />
                            <div className="h-6 w-1/3 bg-gray-200 rounded mt-auto animate-pulse" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
