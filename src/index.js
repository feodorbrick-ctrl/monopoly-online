import React, {createContext, useState} from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import {BrowserRouter} from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById('root'));
const Context = createContext(null);
const ContextProvider = (props) => {

    const [isLoggedIn, setLoggedIn] = useState(false);
    const [switchedUser, setSwitchedUser] = useState({name: "", password: "", gameID: -1});
    const [isGameActive, setGameActive] = useState(true);

    const contextValue = {
        isLoggedIn,
        setLoggedIn,
        switchedUser,
        setSwitchedUser,
        isGameActive,
        setGameActive,
    }
    return (
        <BrowserRouter>
            <Context.Provider value={contextValue}>
                {props.children}
            </Context.Provider>
        </BrowserRouter>
    )
}
root.render(
    <React.StrictMode>
        <ContextProvider>
            <App/>
        </ContextProvider>
    </React.StrictMode>
);

export default Context