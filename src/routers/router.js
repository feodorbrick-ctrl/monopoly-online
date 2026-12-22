import LogPage from "../pages/logPage";
import Home from "../pages/home";

export const routersForLogin = [
    {path: '/', name: '', component: <LogPage/>}
]

export const routersForLogged = [
    {path: '/', name: '', component: <Home/>}
]