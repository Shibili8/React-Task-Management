import { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";


export default function LoginForm() {
    const { login } = useContext(AuthContext);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const submit = e => {
        e.preventDefault();
        const success = login(username, password);
        if (!success) setError("Invalid credentials");
    };


    return (
        <div className="login-container">
            <form className="login" onSubmit={submit}>
                <h2>Login</h2>
                <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
                <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
                <button className="login-btn" type="submit">Login</button>
                {error && <p style={{color:"#c20f0c"}}>{error}</p>}
            </form>
        </div>
    );
}