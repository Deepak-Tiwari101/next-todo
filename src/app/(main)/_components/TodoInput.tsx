import React, {useState} from "react";
import {CircularProgress} from "@mui/joy";

export default function TodoInput({addTodo, loading}: {addTodo: (title: string) => void, loading: boolean}) {
    const [title, setTitle] = useState<string>('');


    function handleAddTodo(e: React.MouseEvent<HTMLButtonElement>, title: string) {
        e.preventDefault();
        addTodo(title);
        setTitle('');
    }

    return (
        <div className="flex flex-col sm:flex-row items-center gap-3 my-6 px-4 md:px-6
         w-[90%] md:w-[50vw] mx-auto mt-10">
            <input
                type="text"
                placeholder="Enter todo title..."
                className="flex-1 px-4 py-4 h-12 rounded-xl
               bg-white/10 backdrop-blur-lg
               border border-white/20
               text-white placeholder-white/70
               focus:outline-none focus:ring-2 focus:ring-white/30
               transition-all duration-200"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button
                className="p-2 rounded-xl h-12 cursor-pointer
               bg-white/20 hover:bg-white/30
               border border-white/30
               text-white font-semibold
               transition-all duration-200"
                onClick={(e) => handleAddTodo(e, title)}
            >
                {loading ? <CircularProgress variant="plain" color="neutral" size="sm" /> : "Add"}
            </button>
        </div>

    )
}