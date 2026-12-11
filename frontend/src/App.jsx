
import { useEffect, useState } from "react";
import API from "./services/studentApi";

function App() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        const connectBackend = async () => {
            try {
                const response = await API.get("/test");
                setMessage(response.data.message);
            } catch (error) {
                console.log("Connection error:", error.message);
            }
        };

        connectBackend();
    }, []);

    return (
        <div>
            <h1>Student Management System</h1>
            <h3>{message}</h3>
        </div>
    );
}

export default App;
