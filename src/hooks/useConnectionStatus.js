import { useCallback, useEffect, useState } from 'react';
import { checkHealth } from '../services/api';

export const useConnectionStatus = () => {
    const [status, setStatus] = useState({
        isConnected: false,
        lastPing: null,
        uptime: 0,
    });

    const checkConnection = useCallback(async () => {
        const newStatus = await checkHealth();
        setStatus(newStatus);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            checkConnection();
        }, 60000);
        return () => clearInterval(interval);
    }, [checkConnection]);

    return { ...status, checkConnection };
};
