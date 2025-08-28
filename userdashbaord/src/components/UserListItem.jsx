import React from 'react';

const UserListItem = ({ user, onSelectUser }) => {
  console.log(`Rendering user: ${user.name}`); // Use this to see re-renders
  return (
    <li onClick={() => onSelectUser(user)}>
      {user.name}
    </li>
  );
};

// Memoize the component to prevent re-renders if props don't change
export default React.memo(UserListItem);