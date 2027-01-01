import {ApiManager} from "./ApiManager";

export default class MessageHandler {
    constructor() {
        this.api = new ApiManager();
    }
    addMassage (lastMessage, setMessages) {
        if (!lastMessage) return;
        const message = lastMessage.message;
        const user = lastMessage.user;
        if (!message) return;
        setMessages(prev => prev[user]?.at(-1) === message.text ? prev : ({
            ...prev,
            [user]:
                this.deleteMessagesCopy([...(prev[user] || []), message.text])
        }));
    };

    deleteMessagesCopy (array) {
        const usersArray = array
        const res = []

        for (let i = 0; i < usersArray.length; i++) {
            const message = usersArray[i];

            if (message !== res[res.length - 1]) {
                res.push(message);
            }
        }

        return res;
    }

    async sendMessage (message, switchedUser, setMessage) {
        if (!message) return
        console.log("Sending message...");
        try {
            await this.api.request('/games', 'PATCH', {id: switchedUser.gameID, message: message, user: switchedUser.name})
            console.log(switchedUser.gameID, message);
            setMessage('')
        } catch (e) {
            console.log('Failed to fetch message', e)
        }

    }

    async updateMessages (switchedUser, polling, setMessages) {
        try {
            const gameID = switchedUser.gameID;
            const games = await this.api.request('/games');
            if (polling.cancelled) return;
            const game = games.body.find(
                game => game.id === gameID
            );
            if (game?.lastMessage) {
                this.addMassage(game.lastMessage, setMessages);
            }
        } catch (e) {
            console.log(e);
        }
        if (!polling.cancelled) {
            polling.timer = setTimeout(() => this.updateMessages(switchedUser, polling, setMessages), 2000);
        }
    };
}
