import { useEffect, useState } from "react"
import supabase from "./supabase"
import LoginPage from "./LoginPage"
import HomePage from "./HomePage"
import "./App.css"

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }

    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null)
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  return (
    <div>
      {user ? <HomePage user={user} /> : <LoginPage />}
    </div>
  )
}

export default App
