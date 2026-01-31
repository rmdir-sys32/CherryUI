import axios from "axios";
import ResponseStatus from "../classes/ResponseStatus";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const handleSet = async (cmd_list) => {
    const key = cmd_list[1];
    const value = cmd_list[2];
    if (key == null || value == null) {
        return new ResponseStatus(false, "Invalid Command", "error")
    }

    const response = await api.post('/set', { key, value });
    if (response == null || response.success == false) {
        return new ResponseStatus(false, "Could not set", "error")
    }

    return new ResponseStatus(true, "Command executed successfully", "success");

}

export const handleGet = async (cmd_list) => {

    if (cmd_list.length != 2) return new ResponseStatus(false, "Expected 1 argument got : " + (cmd_list.length - 1).toString(), "error")

    const key = cmd_list[1].trim();

    if (key == null) return new ResponseStatus(false, "Invalid Command", "error")
    console.log("key", key)

    const response = await api.get(`/get?key=${key}`);

    if (response == null || response.data.success == false) {
        return new ResponseStatus(false, "Key not found", "error")
    }
    console.log("status", response.statusText)
    if (response.statusText == "404") {
        return new ResponseStatus(false, "Not Found", "error");
    }
    return new ResponseStatus(true, response.data.result, "success");
}


export const handleHelp = () => {
    // const commands = {
    //     set: "Set a key value pair",
    //     get: "Get value of a key",
    //     help: "See available commands"
    // }
    const commands = "set <key> <value>\nget <key>\nhelp";
    return new ResponseStatus(true, commands, "success");
}