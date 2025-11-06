import {useRouter} from "next/navigation";
import {useAuthForm} from "@/hooks/useAuthForm"
import {CircularProgress} from "@mui/joy";

export default function Header() {
    const router = useRouter();
    const {showNotification, loading, setLoading} = useAuthForm();

    const handleLogOut = async () => {
        setLoading(true);
        const res = await fetch('/api/auth/logout', {
            method: 'POST'
        });
        if (res.status === 200) {
            router.push('/login');
        } else {
            const data = await res.json();
            const errorMessage = data.error || data.message || 'An error occurred';
            showNotification(errorMessage, 'failure');
        }
        setLoading(false);
    }

    return (
        <header className="flex flex-col sm:flex-row justify-between items-center gap-4 mx-auto w-full md:w-[90%] px-4 md:px-8 py-2 bg-white/10 backdrop-blur-lg shadow-lg shadow-black/70 rounded-b-sm text-white">
            <h2 className="text-lg md:text-2xl font-bold text-center sm:text-left w-full sm:w-auto">
                Welcome to your Todo List
            </h2>
            <div className="w-full sm:w-auto flex justify-center sm:justify-end">
                <button
                    className="p-2 rounded-xl h-12 cursor-pointer bg-white/20 hover:bg-white/30 border border-white/30 text-white font-semibold transition-all duration-200 px-6 flex items-center justify-center"
                    onClick={handleLogOut}
                    disabled={loading}
                >
                    {loading ? <CircularProgress variant="plain" color="neutral" size="sm" /> : "Logout"}
                </button>
            </div>
        </header>
    )
}