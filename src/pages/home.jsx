// message construction
// {
//      user: username,
//      message:
//          {
//              type: message type,
//              text: message text
//          }
// }

import React, {useContext} from 'react';
import Context from "../index";
import cl from './styles/home.module.css'
import Button from "../components/UI/button/button";
import {ApiManager} from "../frameworks/ApiManager";
import {useNavigate} from "react-router-dom";

const Home = () => {
    const {switchedUser} = useContext(Context);
    const api = new ApiManager()
    const navigate = useNavigate();

    const joinRoom = async () => {
        const games = await api.request('/games', 'GET')
        console.log(games)
    }

    const createRoom = async () => {
        const games = (await api.request('/games', 'GET')).body
        console.log(games)
        const addGame = async () => {
            const id = Math.floor(Math.random() * 999999)
            switchedUser.gameID = id
            if (!games.some(game => game.id === id)) {
                console.log(id)

                await api.request('/games', 'POST', {id, lastMessage:
                        {user: switchedUser.name, message: {type: 'log', text: 'creating room'}}
                })
                navigate('/game')
            } else addGame()
        }
        addGame()
    }
    return (
        <div className={cl.home}>
            <h1>Welcome {switchedUser.name}!</h1>
            <div className={cl.gameButtons}>
                <Button name='Join to room' callback={joinRoom} styles={{width: 'min(30vw, 30vh)', height: 'min(10vw, 20vh)'}}/>
                <Button name='Create new room' callback={createRoom} styles={{width: 'min(30vw, 30vh)', height: 'min(10vw, 20vh)'}}/>
            </div>
        </div>
    );
};

export default Home;