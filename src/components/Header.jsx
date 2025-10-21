import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function Header() {
    const { darkMode, toggleTheme } = useAppContext();


    return (
        <header className="bg-[var(--elements-color)] shadow-md py-6">
            <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
                <h1 className="font-extrabold text-3xl">Where in the world?</h1>
                <button
                    onClick={toggleTheme}
                    className="flex items-center gap-2 text-sm font-semibold hover:bg-[var(--elements-hover)]transition-colors duration-200 cursor-pointer px-3 py-1 shadow-md  rounded-md"
                >
                    {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
                </button>
            </div>
        </header>

    );
}
