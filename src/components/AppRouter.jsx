import React, {useContext, useEffect, useState} from 'react';
import {routersForLogin, routersForLogged} from "../routers/router";
import Context from "../index";
import {Navigate, Route, Routes} from "react-router-dom";

const AppRouter = () => {
    const {isLoggedIn} = useContext(Context);
    const [activeRouter, setActiveRouter] = useState(!isLoggedIn ? routersForLogin : routersForLogged);

    useEffect(() => setActiveRouter(!isLoggedIn ? routersForLogin : routersForLogged), [isLoggedIn])
    return (
        <div>
            <Routes>
                {activeRouter.map(router =>
                    <Route
                        key={router.name}
                        path={router.path}
                        element={router.component}
                    />
                )}
                <Route
                    path="*"
                    element={<Navigate to={isLoggedIn ? '/start' : '/'} replace />}
                />
            </Routes>
        </div>
    );
};

export default AppRouter;