import { useAppContext } from "../context/AppContext";
import CountryCard from "./CountryCard";
import CountryCardSkeleton from "./CountryCardSkeleton";

const CountriesContainer = () => {
    const { countries, loading, selectedRegion, searchQuery } = useAppContext();

    if (loading) {
        return (
            <div className="max-w-[1200px] mx-auto px-6 grid gap-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, idx) => (
                    <CountryCardSkeleton key={idx} />
                ))}
            </div>
        );
    }

    const filteredCountries = countries.filter((c) => {
        const matchesSearch = c.name.common.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRegion = selectedRegion && selectedRegion !== "All" ? c.region === selectedRegion : true;
        return matchesSearch && matchesRegion;
    });

    return (
        <div className="max-w-[1200px] mx-auto px-6 grid gap-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredCountries.map((country) => (
                <CountryCard
                    key={country.cca3}
                    flag={country.flags.svg}
                    name={country.name.common}
                    population={country.population}
                    region={country.region}
                    capital={country.capital?.[0]}
                />
            ))}
        </div>
    );
};

export default CountriesContainer;
