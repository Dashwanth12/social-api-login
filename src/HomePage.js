import supabase from "./supabase"

function HomePage({ user }) {
    const logout = async () => {
        await supabase.auth.signOut()
    }

    return (
        <div className="home-container">
            <div className="home-card">
                <h1>🎉 Welcome Home</h1>

                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>User ID:</strong> {user.id}</p>

                <button onClick={logout}>Logout</button>
            </div>
        </div>
    )
}

export default HomePage
