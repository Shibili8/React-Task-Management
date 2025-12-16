import { useContext } from "react";
import { AuthContext } from "./contexts/AuthContext";
import LoginForm from "./components/LoginForm";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";


function App() {
    const { user } = useContext(AuthContext);


    if (!user) return <LoginForm />;


    return user.role === "admin" ? <AdminDashboard /> : <UserDashboard />;
}


export default App;