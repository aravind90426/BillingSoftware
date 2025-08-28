import { createContext, useEffect, useState } from "react";
import { fetchCategories } from "../service/CategoryService";

export const AppContext = createContext(null);

export const AppContextProvider = (props) => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        async function loadData() {
            try {
                const response = await fetchCategories();
                setCategories(response.data);
            } catch (err) {
                console.error("Failed to fetch categories:", err);
            }
        }
        loadData();
    }, []);

    const contextValue = {
        categories,
        setCategories
    };

    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
};
