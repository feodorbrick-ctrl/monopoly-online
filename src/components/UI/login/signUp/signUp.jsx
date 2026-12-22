import React, {useContext, useState} from 'react';
import Input from "../../input/input";
import Button from "../../button/button";
import Context from "../../../../index";
import {useLocation} from "react-router-dom";
import {ApiManager} from "../../../../frameworks/ApiManager";

const SignUp = () => {
    const {setSwitchedUser, setLoggedIn} = useContext(Context);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const api = new ApiManager();
    const authorization = () => {
        if (username && password) {
            setSwitchedUser({name: username, password: password});
            setLoggedIn(true)
            console.log(username, password);
            api.request('/users', 'POST', {name: username, password: password});
        }
    }
    return (
        <div>
            <Input placeholder='Username' value={username} callback={(event) => setUsername(event)} />
            <Input placeholder='Password' value={password} callback={(event) => setPassword(event)} />
            <Button name='Sign Up' callback={authorization} />
        </div>
    );
};

export default SignUp;