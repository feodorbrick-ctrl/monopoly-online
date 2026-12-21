import { ApiManager } from '../../../../frameworks/ApiManager';
import {useEffect, useState} from "react";

const api = new ApiManager();

const SignIn = () => {
    const [users, setUsers] = useState([]);
    const [status, setStatus] = useState('Loading');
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
            {users.map((user) => (
                <div key={user.id ?? user.name}>{user.name}</div>
            ))}
        </div>
    );
};

export default SignIn;
