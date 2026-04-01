import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      // Simulate login logic
      if (email && password) {
        navigate('/dashboard');
      }
    } else {
      // Simulate signup logic
      if (name && email && password && password === confirmPassword) {
        navigate('/dashboard');
      } else if (password !== confirmPassword) {
        alert('Passwords do not match');
      }
    }
  };

  return (
    <div 
      className="flex align-items-center justify-content-center min-h-screen bg-cover bg-center bg-no-repeat relative" 
      style={{ 
        backgroundImage: 'url("https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=80")',
        backgroundColor: 'var(--surface-ground)' 
      }}
    >
      {/* Dark overlay to make the login card pop */}
      <div className="absolute top-0 left-0 w-full h-full bg-black-alpha-60"></div>
      
      <div className="surface-card p-5 shadow-8 border-round-2xl w-full z-1" style={{ maxWidth: '450px' }}>
        <div className="text-center mb-5">
          <img src="https://primefaces.org/cdn/primereact/images/logo.png" alt="logo" height={50} className="mb-3" />
          <div className="text-900 text-3xl font-medium mb-3">
            {isLogin ? 'Welcome Back' : 'Create an Account'}
          </div>
          <span className="text-600 font-medium line-height-3">
            {isLogin ? 'Sign in to your TPO Dashboard' : 'Sign up for a new account'}
          </span>
        </div>

        <form onSubmit={handleAuth}>
          {!isLogin && (
            <>
              <label htmlFor="name" className="block text-900 font-medium mb-2">
                Name
              </label>
              <InputText
                id="name"
                type="text"
                className="w-full mb-3"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label htmlFor="email" className="block text-900 font-medium mb-2">
            Email
          </label>
          <InputText
            id="email"
            type="text"
            className="w-full mb-3"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <label htmlFor="password" className="block text-900 font-medium mb-2">
            Password
          </label>
          <Password
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            toggleMask
            className="w-full mb-3"
            inputClassName="w-full"
            placeholder="Enter your password"
            feedback={!isLogin}
            required
            autoComplete={isLogin ? "current-password" : "new-password"}
          />

          {!isLogin && (
            <>
              <label htmlFor="confirmPassword" className="block text-900 font-medium mb-2">
                Confirm Password
              </label>
              <Password
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                toggleMask
                className="w-full mb-3"
                inputClassName="w-full"
                placeholder="Confirm your password"
                feedback={false}
                required
                autoComplete="new-password"
              />
            </>
          )}

          {isLogin && (
            <div className="flex align-items-center justify-content-between mb-6">
              <div className="flex align-items-center">
                <Checkbox 
                  id="rememberme" 
                  checked={rememberMe} 
                  onChange={(e) => setRememberMe(e.checked ?? false)} 
                  className="mr-2" 
                />
                <label htmlFor="rememberme" className="text-900 cursor-pointer">Remember me</label>
              </div>
              <a href="#" className="font-medium no-underline ml-2 text-blue-500 hover:text-blue-600 text-right cursor-pointer">
                Forgot password?
              </a>
            </div>
          )}

          {!isLogin && <div className="mb-4"></div>}

          <Button 
            label={isLogin ? "Sign In" : "Sign Up"} 
            icon="pi pi-user" 
            className="w-full p-button-primary p-3 text-xl mb-3" 
            type="submit" 
          />

          <div className="text-center mt-3">
            <span className="text-600 font-medium line-height-3">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
            </span>
            <a 
              href="#" 
              className="font-medium no-underline text-blue-500 hover:text-blue-600 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setIsLogin(!isLogin);
              }}
            >
              {isLogin ? "Sign up" : "Sign in"}
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
