import axios from 'axios';

export class ApiManager {
    async request(url, method = 'GET', jsonRawData = {}) {
        try {
            method = method.toUpperCase();

            const res = await axios.request({
                url,
                method,
                params: method === 'GET' ? jsonRawData : undefined,
                data: method !== 'GET' ? jsonRawData : undefined,
            });

            return {
                status: 'Ok',
                body: res.data,
            };
        } catch (e) {
            console.error(e);
            return {
                status: 'Fail',
                body: e.response?.data ?? e.message,
            };
        }
    }
}