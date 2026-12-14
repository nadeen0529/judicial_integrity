import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onLogin({ name, email });
    navigate("/");
  }

  return (
    <main className="max-w-md mx-auto p-8 my-10 bg-white rounded border shadow">
      <h2 className="text-2xl font-bold text-blue-900 mb-4">Student Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold mb-1">Full Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">University Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@stu.najah.edu"
            className="w-full p-2 border rounded"
          />
        </div>
        <button type="submit" className="w-full bg-blue-900 text-white font-bold p-2 rounded">
          Login
        </button>
      </form>
    </main>
  );
}

export default Login;
