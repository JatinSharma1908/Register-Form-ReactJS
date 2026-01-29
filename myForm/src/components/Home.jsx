import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Welcome Home!</h2>
      
      <div className="user-info-container">
        <p className="user-info-text">
          <strong>Name:</strong> {user?.name}
        </p>
        <p className="user-info-text">
          <strong>Email:</strong> {user?.email}
        </p>
        <p className="user-info-text">
          <strong>Phone:</strong> {user?.phone}
        </p>
      </div>

      <button 
        onClick={handleLogout}
        className="submit-button logout-button"
      >
        Logout
      </button>
    </div>
  );
}

export default Home;