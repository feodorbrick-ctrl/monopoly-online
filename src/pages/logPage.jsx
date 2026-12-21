import React, {useState} from 'react';
import cl from './styles/logPage.module.css'
import Button from "../components/UI/button/button";
import SignIn from "../components/UI/login/signIn/signIn";
import SignUp from "../components/UI/login/signUp/signUp";

const LogPage = () => {
    const [switchedSignType, setSignType] = useState(null);
    return (
        <div className={cl.logZone}>
            {!switchedSignType &&
                <div>
                    <Button name={'Sign In'} callback={() => setSignType(<SignIn/>)}/>
                    <Button name={'Sign Up'} callback={() => setSignType(<SignUp/>)}/>
                </div>
            }
            {switchedSignType &&
                <div>
                    <Button styles={{padding: '10px', width: 'fit-content', position: 'absolute', left: '30vw'}} name={<div>&crarr;</div>} callback={() => setSignType(null)}/>
                    <br/>
                    <br/>
                    {switchedSignType}
                </div>
            }
        </div>
    );
};

export default LogPage;