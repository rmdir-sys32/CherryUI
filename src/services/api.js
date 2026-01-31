import ResponseStatus from '@/classes/ResponseStatus';
import axios from 'axios';
import { handleGet, handleHelp, handleSet } from '../utils/CommandHandling';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const executeCommand = async (cmdText) => {
    const checkConnection = await checkHealth();
    if (!checkConnection.isConnected) {
        return new ResponseStatus(false, "Server is not connected", "error");
    }
    cmdText = cmdText.toLowerCase().trim();
    const cmd_list = cmdText.split(" ");

    if (!cmdText || cmdText.trim() == "") return new ResponseStatus(false, "Invalid Command", "error")

    try {
        switch (cmd_list[0]) {
            case "set":
                const result_set = await handleSet(cmd_list);
                return result_set;
            case "get":
                const result_get = await handleGet(cmd_list);
                return result_get;
            case "help":
                const result_help = await handleHelp();
                console.log("result : " + result_help)
                return result_help;
            default:
                return new ResponseStatus(false, "Unsupported Command", "error")


        }
    } catch (error) {
        console.error('Command execution error:', error);
        if (error.status == 404) {
            return new ResponseStatus(false, "Key does not exist or could not be fetched", "error");
        }
        return new ResponseStatus(false, error.message || 'Failed to connect to server', 'error');
    }
};

export const checkHealth = async () => {
    try {
        const response = await api.get('/');
        console.log(response.data)
        return {
            isConnected: true,
            lastPing: new Date(),
            uptime: response.data
        };
    } catch (error) {
        return {
            isConnected: false,
            lastPing: null,
            uptime: 0,
        };
    }
};

export default { executeCommand, checkHealth };
