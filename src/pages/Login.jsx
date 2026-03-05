import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BoltLoginForm from '../components/BoltLoginForm';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        navigate('/'); // Redirect to home page on successful login
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError('An unexpected error occurred during login.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignUpClick = () => {
    navigate('/register');
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {error && <div className="text-red-500 mb-4 text-center">{error}</div>}
      <BoltLoginForm
        onSignInClick={handleSignIn}
        onSignUpClick={handleSignUpClick}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        loading={loading}
      />
    </div>
  );
};

export default Login;
