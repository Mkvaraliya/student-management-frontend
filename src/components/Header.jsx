const Header = () => {
    
    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/login';
    }
    
    return (
        <header className="bg-gray-700 text-white px-6 py-3 shadow flex justify-between items-center">
            <h1 className="text-lg font-medium">
                Student Management Application
            </h1>
            <button
                onClick={handleLogout}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow transition"
            >
                Logout
            </button>
        </header>
    );
};

export default Header;