import React, {useContext} from 'react';
import Context from "../../../index";
import Button from "../button/button";
import cl from './header.module.css'

const Header = () => {
    const {setGameActive, switchedUser} = useContext(Context);
    return (
        <div className={cl.header}>
            <h4>ID : {switchedUser.gameID}</h4>
            <Button name="stop" callback={() => setGameActive(false)}/>
        </div>
    );
};

export default Header;