
import './chat.css';
import { useContext, useEffect, useState } from "react";
import Context from "../../../index";
import Button from "../button/button";
import Input from "../input/input";
import MessageHandler from "../../../frameworks/messageHandler";

function Chat() {
    const [messages, setMessages] = useState({});
    const [message, setMessage] = useState('');
    const { switchedUser, isGameActive } = useContext(Context);
    const [messageHandler] = useState(() => new MessageHandler());

    useEffect(() => {
        if (!isGameActive || !switchedUser.gameID) return;

        const polling = { cancelled: false, timer: null };
        messageHandler.updateMessages(switchedUser, polling, setMessages);

        return () => {
            polling.cancelled = true;
            clearTimeout(polling.timer);
        };
    }, [isGameActive, switchedUser, switchedUser.gameID, messageHandler]);

    return (
        <div className="chat-container">
            <main className="chat-main">
                {Object.keys(messages).map(user => (
                    <div key={user}>
                        <h3>{user}:</h3>
                        <br/>

                        {messages[user].map((message, index) => (
                            <p key={index}>
                                {JSON.stringify(message)}
                            </p>
                        ))}
                    </div>
                ))}
            </main>
            <div className="chat-send">
                <Input placeholder='message' value={message} callback={setMessage}/>
                <Button name='send' callback={() => messageHandler.sendMessage(message, switchedUser, setMessage)}/>
            </div>
        </div>
    );
}

export default Chat;
