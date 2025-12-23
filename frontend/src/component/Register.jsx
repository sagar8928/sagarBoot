import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../service/auth.js';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await registerUser(form);
      navigate('/login');
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <form onSubmit={submit} className="bg-gray-900 p-6 rounded w-80">
        <h2 className="text-xl mb-4 font-bold">Register</h2>

        {error && <p className="text-red-400 mb-2">{error}</p>}

        <input
          placeholder="Name"
          className="w-full mb-3 p-2 bg-gray-800 rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 bg-gray-800 rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 bg-gray-800 rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="w-full bg-green-600 py-2 rounded">Register</button>
      </form>
    </div>
  );
}

export default Register;
