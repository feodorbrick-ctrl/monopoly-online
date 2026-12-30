import './chat.css';
import {useState} from "react";
import {ApiManager} from "../../../frameworks/ApiManager";


function Chat() {
    const [messages, setMessages] = useState({})
    const api = new ApiManager();

    const addMassage = (lastMessage) => {
        console.log(lastMessage);
        const message = lastMessage.message;
        if (messages.lastMessage.user.includes(message) || !lastMessage.message) return;

        if (message.type === 'log') {
            messages.lastMessage.user.push(message);
        }
    }

    const updateMessages = async () => {
        try {
            await addMassage(api.request('/games').lastMessage)
            console.log(api.request('/games'))
        } catch (e) {
            console.log(e)
        }
        // setTimeout(updateMessages, 2000);
    }

    updateMessages()


    return (
        <div className="chat-container">
            <main className="chat-main">
                {Array.from(Array(20).keys()).map(i =>
                    <h2>{i}CHAT</h2>
                )}
            </main>
        </div>
    );
}

export default Chat;
