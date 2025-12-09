import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import UserProfile from './UserProfile';

const UserList = () => {
  const { users } = useContext(AppContext);

  return (
    <div>
      <h2>List of Users</h2>
      {users.map(user => (
        <UserProfile key={user.id} user={user} />
      ))}
    </div>
  );
};

export default UserList;
