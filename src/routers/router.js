import LogPage from "../pages/logPage";
import Home from "../pages/home";
import Game from "../pages/game";

export const routersForLogin = [
    {path: '/', name: '', component: <LogPage/>}
]

export const routersForLogged = [
    {path: '/', name: '', component: <Home/>},
    {path: '/game', name: 'game', component: <Game/>},
]