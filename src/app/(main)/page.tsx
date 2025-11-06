'use client';

import { Suspense, useEffect } from "react";
import {Alert} from "@mui/joy";
import {useAuthForm} from "@/hooks/useAuthForm";
import {useSearchParams} from "next/navigation";
import useTodos from "@/hooks/useTodos";

import Header from "@/app/(main)/_components/header";
import TodoInput from "@/app/(main)/_components/TodoInput";
import Container from "@/app/(main)/_components/Container";
import Card from "@/app/(main)/_components/Card";


function HomeContent() {
    const {notification, showNotification, router} = useAuthForm();
    const searchParams = useSearchParams();


    const {todos, isLoading, addTodo, updateTodo, deleteTodo} = useTodos({ showNotification });

    //  login success notification ( triggered just once )
    useEffect(() => {
        const loginSuccess = searchParams.get('login');
        if (loginSuccess === 'success') {
            showNotification('Login successful', 'success');
        }
        const newSearchParams = new URLSearchParams(searchParams.toString());
        newSearchParams.delete('login');

        const newUrl = newSearchParams.toString()
            ? `${window.location.pathname}?${newSearchParams.toString()}`
            : window.location.pathname;

        router.replace(newUrl);
    }, []);


    return (
        <div className="flex flex-col h-screen w-screen overflow-y-auto">
            <Header/>
            <TodoInput addTodo={addTodo} loading={isLoading}/>
            <Container>
                {todos.map((todo) => {
                    return <Card key={todo._id} todo={todo} deleteTodo={deleteTodo} updateTodo={updateTodo} />
                })}
            </Container>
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

        </div>

    )
}

export default function Home() {
    return (
        <Suspense fallback={null}>
            <HomeContent />
        </Suspense>
    );
}