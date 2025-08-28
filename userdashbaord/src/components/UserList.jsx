import React, { useCallback } from 'react';
import UserListItem from './UserListItem';

const UserList = ({ users, onSelectUser }) => {
  // Memoize the handler function passed to the children
  const handleSelectUser = useCallback(
    (user) => {
      onSelectUser(user);
    },
    [onSelectUser]
  );

  return (
    <ul>
      {users.map(user => (
        <UserListItem
          key={user.id}
          user={user}
          onSelectUser={handleSelectUser}
        />
      ))}
    </ul>
  );
};

export default UserList;