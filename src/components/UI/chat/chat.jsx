
import './chat.css';
import { useContext, useEffect, useState } from "react";
import { ApiManager } from "../../../frameworks/ApiManager";
import Context from "../../../index";
import Button from "../button/button";

function Chat() {
    const [messages, setMessages] = useState({});
    const [isGameActive, setGameActive] = useState(true);
    const api = new ApiManager();
    const { switchedUser } = useContext(Context);

    const addMassage = (lastMessage) => {
        if (!lastMessage) return;
        const message = lastMessage.message;
        const user = lastMessage.user;
        if (!message || message.type !== 'log' && message.text === messages[user][messages[user].length - 1]) return;
        setMessages(prev => ({
            ...prev,
            [user]: [
                ...(prev[user] || []),
                message.text
            ]
        }));
    };
    useEffect(() => {
        if (!isGameActive || !switchedUser.gameID) return;

        let cancelled = false;
        let timer = null;

        const updateMessages = async () => {
            try {
                const gameID = switchedUser.gameID;
                const games = await api.request('/games');
                if (cancelled) return;
                const game = games.body.find(
                    game => game.id === gameID
                );
                if (game?.lastMessage) {
                    addMassage(game.lastMessage);
                }
            } catch (e) {
                console.log(e);
            }
            if (!cancelled) {
                timer = setTimeout(updateMessages, 2000);
            }
        };

        updateMessages();

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };

    }, [isGameActive, switchedUser.gameID]);

    return (
        <div className="chat-container">
            <main className="chat-main">
                {Object.keys(messages).map(user => (
                    <div key={user}>
                        <h3>{user}</h3>

                        {messages[user].map((message, index) => (
                            <p key={index}>
                                {JSON.stringify(message)}
                            </p>
                        ))}
                    </div>
                ))}
            </main>
            <Button name="stop" callback={() => setGameActive(false)} styles={{height: '15%', position: 'absolute', bottom: '0'}}
            />
        </div>
    );
}

export default Chat;
