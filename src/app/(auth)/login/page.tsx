'use client';

import Link from "next/link";
import {Alert, CircularProgress} from "@mui/joy";
import {useAuthForm} from "@/hooks/useAuthForm";
import {useEffect} from "react";


export default function LoginPage() {
    const {
        email,
        setEmail,
        password,
        setPassword,
        loading,
        setLoading,
        notification,
        showNotification,
        resetForm,
        router
    } = useAuthForm();

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        if (searchParams.get('registered') === 'true') {
            showNotification('Registration successful! Please log in.', 'success');
            // Clean up the URL
            const newUrl = window.location.pathname;
            window.history.replaceState({}, '', newUrl);
        }
    }, []);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        resetForm();
        setLoading(true);

        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {'Content-Type': "application/json"},
            body: JSON.stringify({email, password})
        });

        setLoading(false);

        const data = await res.json();
        if (res.status === 200) {
            // success notification will be shown in Home page
            router.push('/?login=success');
        }
        else {
            const errorMessage = data.error || data.message || 'An error occurred';
            showNotification(errorMessage, 'failure');
        }
    }

    return (
        <>
            <form className='flex flex-col items-center justify-center border border-white/20
                       rounded-lg p-8 min-w-[25vw] relative z-10 top-[-25%]
                       md:top-0 backdrop-blur-md bg-white/10
                       shadow-2xl shadow-black/20
                       transition-all duration-300 hover:bg-white/15' onSubmit={handleLogin}>
                <h1 className='text-2xl font-bold mb-4'>Login</h1>
                <input type="email" placeholder='Email' className='border border-white/30 rounded w-full p-3
                     mb-4 b-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none
                     focus:border-white/50 focus:bg-white/15 transition-all duration-200'
                       value={email} onChange={e => setEmail(e.target.value)}/>
                <input type="password" placeholder='Password' className='border border-white/30 rounded w-full p-3
                     mb-4 b-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none
                     focus:border-white/50 focus:bg-white/15 transition-all duration-200'
                       value={password} onChange={e => setPassword(e.target.value)}/>
                <button type='submit' className='bg-blue-800 cursor-pointer hover:bg-blue-700 text-white py-2
                        px-4 rounded w-full h-12'
                        disabled={loading}
                >
                    {loading ? <CircularProgress variant="plain" color="neutral" size="sm"/> : "Login"}
                </button>
                <p className='mt-4'>Don&#39;t have an account?
                    <Link href='/register' className='text-blue-700 font-bold hover:underline hover:text-blue-500 ml-1'>
                        Register
                    </Link>
                </p>
            </form>
            <div className='absolute bottom-5 left-1/2 -translate-x-1/2'>
                {notification.message && (
                    <Alert
                        color={notification.type === 'success' ? 'success' : 'danger'}
                        size="md"
                        variant="solid"
                        className="alert-transition alert-enter"
                    >
                        {notification.message}
                    </Alert>
                )}
            </div>
        </>
    )
}