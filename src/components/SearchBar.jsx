import { useAppContext } from "../context/AppContext";

const SearchBar = () => {
    const { searchQuery, setSearchQuery } = useAppContext();

    return (
        <input
            type="text"
            placeholder="Search for a country..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="p-3 rounded shadow-md w-full md:w-80 bg-[var(--elements-color)] text-[var(--text-color)]"
        />
    );
};

export default SearchBar;
