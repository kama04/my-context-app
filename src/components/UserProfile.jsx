import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import '../index.css'; 

const UserProfile = ({ user }) => {
  const { theme } = useContext(AppContext); 

  return (
    <div className="user-profile">
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
};

export default UserProfile;


