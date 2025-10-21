export default function CountryCard({ flag, name, population, region, capital }) {
    return (
        <div className="bg-[var(--elements-color)] rounded-md shadow-md overflow-hidden hover:scale-105 transition-transform">
            <img src={flag} alt={`${name} flag`} className="w-full h-40 object-cover" />
            <div className="p-6">
                <h3 className="font-extrabold text-lg mb-3">{name}</h3>
                <p><strong>Population:</strong> {population ? population.toLocaleString() : "N/A"}</p>
                <p><strong>Region:</strong> {region || "N/A"}</p>
                <p><strong>Capital:</strong> {capital || "N/A"}</p>
            </div>
        </div>
    );
}
