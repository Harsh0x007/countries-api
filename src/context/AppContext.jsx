import { useContext, createContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
    const [darkMode, setDarkMode] = useState(
        JSON.parse(localStorage.getItem("darkMode")) || false
    );
    
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRegion, setSelectedRegion] = useState("");
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);

    const toggleTheme = () => setDarkMode(prev => !prev);

    // Sync dark mode class with body
    useEffect(() => {
        document.body.classList.toggle("dark", darkMode);
        localStorage.setItem("darkMode", JSON.stringify(darkMode));
    }, [darkMode]);

    // Fetch countries safely
    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3")
            .then(res => res.json())
            .then(data => {
                setCountries(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching countries:", err);
                setLoading(false);
            });
    }, []);

    return (
        <AppContext.Provider
            value={{
                darkMode,
                toggleTheme,
                searchQuery,
                setSearchQuery,
                selectedRegion,
                setSelectedRegion,
                countries,
                loading,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    return useContext(AppContext);
}
