import { ApiManager } from '../../../../frameworks/ApiManager';
import React, {useContext, useEffect, useState} from "react";
import Input from "../../input/input";
import Button from "../../button/button";
import Context from "../../../../index";

const api = new ApiManager();

const SignIn = () => {
    const {setSwitchedUser, setLoggedIn} = useContext(Context);
    const [users, setUsers] = useState([]);
    const [status, setStatus] = useState('Loading');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const signIn = () => {
        if (users.some(user => user.name === username && user.password === password)) {
            setSwitchedUser({name: username, password: password});
            setLoggedIn(true)
        }
    }

    useEffect(() => {
        const getUsers = async () => {
            const { status, body: answer } = await api.request('/api/users', 'GET');
            if (status === 'Ok' && Array.isArray(answer)) {
                console.log(answer);
                setUsers(answer);
                setStatus('OK');
            } else {
                setStatus('Fail');
            }
        }
        getUsers();
    }, []);

    if (status === 'Loading') return <div>Loading...</div>;

    if (status === 'Fail') {
        return <div>Something went wrong.</div>;
    }

    if (!users.length) return <div>Database don`t can any users to sign in  </div>;

    return (
        <div>
            <Input placeholder='Username' value={username} callback={(event) => setUsername(event)} />
            <Input placeholder='Password' value={password} callback={(event) => setPassword(event)} />
            <Button name='Sign In' callback={signIn}/>
        </div>
    );
};

export default SignIn;
