import {useEffect, useState} from "react";
import {type Todo} from "@/types/Todo";

const useTodos = ({showNotification}: {
    showNotification: (message: string, type: 'success' | 'failure') => void
}) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        let isMounted = true;
        const controller = new AbortController();

        const fetchTodos = async () => {
            try {
                setIsLoading(true);
                const res = await fetch('api/todos', {
                    signal: controller.signal
                });
                const data = await res.json();

                if(!isMounted || controller.signal.aborted) return;
                    if (res.status === 200) {
                        setTodos(data.todos);
                    } else {
                        showNotification(data.error || 'Failed to fetch todos', 'failure');
                    }

            } catch (error) {
                console.log(error);
                if (isMounted && !controller.signal.aborted)
                    showNotification('Failed to fetch todos', 'failure');
            } finally {
                if (isMounted && !controller.signal.aborted)
                    setIsLoading(false);
            }
        }
        fetchTodos();

        return () => {
            isMounted = false;
            controller.abort();
        }
    }, []);

    async function addTodo(title: string) {
        try {
            setIsLoading(true);
            const res = await fetch('/api/todos', {
                method: 'POST',
                headers: {'Content-Type': "application/json"},
                body: JSON.stringify({title})
            });
            const data = await res.json();

            if(res.status === 201) {
                showNotification('Todo added successfully', 'success');
                setTodos([...todos, data]);
            } else {
                showNotification(data.error || 'Failed to add todo', 'failure');
            }
        } catch (error) {
            console.log(error);
            showNotification('Failed to add todo', 'failure');
        } finally {
            setIsLoading(false);
        }
    }

    async function updateTodo(id: string, title: string, completed: boolean) {
        const res = await fetch(`api/todos/${id}`, {
            method: 'PUT',
            headers: {'Content-Type': "application/json"},
            body: JSON.stringify({title, completed})
        });
        const data = await res.json();

        if(res.status === 200) {
            showNotification('Todo updated successfully', 'success');
            setTodos((prev) => {
                return prev.map((todo) => {
                    if(todo._id === id) {
                        return {...todo, title, completed}
                    }
                    return todo;
                });
            });
        } else {
            showNotification(data.error || 'Failed to update todo', 'failure');
        }
    }

    async function deleteTodo(id: string) {
        try {
            setIsLoading(true);
            const res = await fetch(`api/todos/${id}`, {
                method: 'DELETE'
            });
            const data = await res.json();

            if(res.status === 200) {
                showNotification('Todo deleted successfully', 'success');
                setTodos((prev) => {
                    return prev.filter((todo) => todo._id !== id);
                });
            } else {
                showNotification(data.error || 'Failed to delete todo', 'failure');
            }
        } catch (error) {
            console.log(error);
            showNotification('Failed to delete todo', 'failure');
        } finally {
            setIsLoading(false);
        }
    }

    return {
        todos,
        isLoading,
        addTodo,
        updateTodo,
        deleteTodo
    }
}

export default useTodos;
