import { useState } from "react"
import supabase from "./supabase"
import googleLogo from "./assets/goggle.png"
import gmailLogo from "./assets/gmail.png"
function LoginPage() {
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")

    const handleGoogleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: "google",
        })
    }

    const handleEmailOtp = async () => {
        if (!email) {
            setError("Please enter email")
            return
        }

        setLoading(true)
        setError("")
        setMessage("")

        await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: "https://social-api-login.vercel.app",
            },
        })

        setLoading(false)

        if (error) {
            setError(error.message)
        } else {
            setMessage("Check your email ✉️ Login link sent")
        }
    }

    return (
        <div className="login-container">
            <div className="card">
                <h1>Welcome Back 👋</h1>
                <p className="subtitle">Login to continue</p>

                <input
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {error && <p className="error">{error}</p>}
                {message && <p className="success">{message}</p>}

                <p className="divider">OR</p>

               
                <button
                    className="auth-btn"
                    onClick={handleEmailOtp}
                    disabled={loading}
                >
                    <img
                        src={gmailLogo}
                        alt="Gmail"
                        className="google-icon"
                    />
                    <span>
                        {loading ? "Sending..." : "Email OTP"}
                    </span>
                </button>

               
                <button className="auth-btn" onClick={handleGoogleLogin}>
                    <img
                        src={googleLogo}
                        alt="Google"
                        className="google-icon"
                    />
                    <span>Continue with Google</span>
                </button>
            </div>
        </div>
    )
}

export default LoginPage
