import {useState} from "react";
import {type Todo} from "@/types/Todo";
import {Edit, Trash, Check, X} from "lucide-react";

export default function Card({todo, deleteTodo, updateTodo}: {
    todo: Todo,
    deleteTodo: (id: string) => void,
    updateTodo: (id: string, title: string, completed: boolean) => void
}) {

    const [isConfirmingDelete, setIsConfirmingDelete] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [newTitle, setNewTitle] = useState<string>(todo.title);
    const [newCompletionStatus, setNewCompletionStatus] = useState<boolean>(todo.completed);

    function handleUpdateTodo() {
        updateTodo(todo._id, newTitle, newCompletionStatus);
        setIsEditing(false);
    }

    return (
        <div className={`relative p-4 h-fit rounded-2xl backdrop-blur-lg 
        shadow-lg text-white placeholder-white/70
        focus:outline-none focus:ring-2 focus:ring-white/30
        transition-all duration-300 ${isConfirmingDelete ? 'translate-x-[-20px]' : ''}
        ${todo.completed ? 'bg-green-600/30' : 'bg-white/10 border border-white/20'}
        `}>

            {/* Dimmed content wrapper */}
            <div className={`${isConfirmingDelete ? 'opacity-30' : 'opacity-100'} transition-opacity duration-300`}>
                {/*Normal display mode*/}
                {!isEditing && (
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold">{todo.title}</h3>
                            <span className="text-sm opacity-80">
                                {todo.completed ? "✅ Done" : "🕒 Todo"}
                            </span>
                        </div>
                        <div className="flex gap-3">
                            {!isConfirmingDelete && <Edit
                                onClick={() => setIsEditing(true)}
                                className="cursor-pointer hover:text-blue-600 transition-all duration-200"
                            />}
                            <Trash
                                onClick={() => setIsConfirmingDelete(true)}
                                className="cursor-pointer hover:text-red-500 transition-all duration-200"
                            />
                        </div>
                    </div>
                )}

                {/*Editing display mode*/}
                {isEditing && !isConfirmingDelete && (
                    <div className="space-y-3">
                        <input
                            className="w-full p-2 rounded-xl backdrop-blur-sm
                                       bg-white/10 border-white/20 text-white
                                       focus:outline-none"
                            type="text"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            autoFocus={true}
                        />
                        <div className="flex items-center gap-3">
                            <label htmlFor="completed" className="text-md">Completed:</label>
                            <input
                                className="cursor-pointer h-5 w-5"
                                id="completed"
                                type="checkbox"
                                checked={newCompletionStatus}
                                onChange={(e) => setNewCompletionStatus(e.target.checked)}
                            />
                        </div>
                        <div className="flex items-center gap-3 justify-end-safe">
                            <X
                                className="w-8 h-8 cursor-pointer text-red-300 hover:text-red-500
                                hover:scale-110 transition-all duration-200"
                                onClick={() => setIsEditing(false)}
                            />
                            <Check
                                className="w-8 h-8 cursor-pointer text-green-200 hover:text-green-500
                                hover:scale-110 transition-all duration-200"
                                onClick={handleUpdateTodo}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Delete confirmation overlay - fully opaque and centered */}
            {isConfirmingDelete && (
                <div className="absolute inset-0 flex items-center justify-center gap-4">
                    <button
                        onClick={() => deleteTodo(todo._id)}
                        className="px-6 py-2 bg-white text-red-600 font-semibold rounded-lg
                                   hover:bg-red-100 transition-all duration-200 shadow-lg z-10"
                    >
                        Delete
                    </button>
                    <button
                        onClick={() => setIsConfirmingDelete(false)}
                        className="px-6 py-2 bg-white/20 text-white font-semibold rounded-lg
                                   hover:bg-white/30 transition-all duration-200 shadow-lg z-10"
                    >
                        Cancel
                    </button>
                </div>
            )}
        </div>
    )
}