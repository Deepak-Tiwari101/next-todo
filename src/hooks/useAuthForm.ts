"use client";

import {useState} from 'react';
import {useRouter} from 'next/navigation';

type NotificationType = {
    message: string;
    type: 'success' | 'failure';
};

export const useAuthForm = () => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [notification, setNotification] = useState<NotificationType>({
        message: '',
        type: 'success',
    });

    const router = useRouter();

    const showNotification = (message: string, type: 'success' | 'failure') => {
        setNotification({message, type});
        setTimeout(() => {
            setNotification({message: '', type: 'success'});
        }, 2500);
    };

    const resetForm = () => {
        setEmail('');
        setPassword('');
    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        loading,
        setLoading,
        notification,
        setNotification,
        showNotification,
        resetForm,
        router,
    };
};
