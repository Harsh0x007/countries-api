import { useAppContext } from "./context/AppContext";
import Header from "./components/Header";
import CountriesContainer from "./components/CountriesContainer";
import SearchBar from "./components/SearchBar";
import SelectMenu from "./components/SelectMenu";
import { useState } from "react";

function App() {
  const { darkMode } = useAppContext();
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-[var(--background-color)] text-[var(--text-color)] transition-colors duration-300">
        <Header />
        <div className="max-w-[1200px] mx-auto px-6 mt-8 mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <SearchBar />
          <SelectMenu />
        </div>
        <CountriesContainer search={search} region={region} />
      </div>
    </div>
  );
}

export default App;
