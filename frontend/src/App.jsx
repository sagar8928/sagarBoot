import { Routes, Route, Navigate } from 'react-router-dom';
import Bot from './component/bot';
import Login from './component/Login';
import Register from './component/Register';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Bot />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
