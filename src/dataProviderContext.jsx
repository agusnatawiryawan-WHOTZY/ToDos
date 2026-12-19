import { createContext, useState } from "react";

export const TodoContext = createContext();

export function ProvideData ({children}){
    const [array, setArray] = useState([])

    return(
        <TodoContext.Provider value={{array, setArray}}>
            {children}
        </TodoContext.Provider>
    )
}