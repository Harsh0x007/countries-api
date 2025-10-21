import { useAppContext } from "../context/AppContext"

const SelectMenu = () => {
    const { selectedRegion, setSelectedRegion } = useAppContext();

        return (
        <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="p-3 rounded shadow-md bg-[var(--elements-color)] text-[var(--text-color)] w-full md:w-52"
        >
            <option value="">Filter by Region</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
        </select>
    );
};

export default SelectMenu;
