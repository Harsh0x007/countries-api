export default function CountryCardSkeleton() {
    return (
        <div className="bg-[var(--elements-color)] rounded-md overflow-hidden animate-pulse shadow-md">
            {/* Image placeholder */}
            <div className="w-full h-40 bg-gray-300 dark:bg-gray-400"></div>

            {/* Text placeholders */}
            <div className="p-6 space-y-3">
                <div className="h-6 w-3/4 bg-gray-300 dark:bg-gray-300 rounded"></div>
                <div className="h-4 w-1/2 bg-gray-300 dark:bg-gray-300 rounded"></div>
                <div className="h-4 w-1/3 bg-gray-300 dark:bg-gray-300 rounded"></div>
                <div className="h-4 w-1/4 bg-gray-300 dark:bg-gray-300 rounded"></div>
            </div>
        </div>
    );
}
