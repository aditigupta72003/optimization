import React, { useState, Suspense, lazy } from 'react';
import useSWR, { mutate } from 'swr';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

// Use React.lazy to code-split the UserDetails component
const UserDetails = lazy(() => import('./components/UserDetails'));

const fetcher = url => fetch(url).then(res => res.json());

const App = () => {
  const { data: users, error, isLoading } = useSWR(
    'https://jsonplaceholder.typicode.com/users',
    fetcher
  );
  const [selectedUser, setSelectedUser] = useState(null);

  const handleAddUser = async (newUser) => {
    // Optimistically update the UI by adding the new user to the SWR cache
    // This is not a real POST request, just for demonstration
    const updatedUsers = [...users, { id: Date.now(), ...newUser }];
    mutate('https://jsonplaceholder.typicode.com/users', updatedUsers, false);
    // You would add your API call here: await fetch(...)
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
  };

  return (
    <div>
      <h1>User Dashboard</h1>

      {/* User Form */}
      <UserForm onAddUser={handleAddUser} />

      {/* User List */}
      {isLoading && <div>Loading users...</div>}
      {error && <div>Failed to load users.</div>}
      {users && (
        <UserList users={users} onSelectUser={handleSelectUser} />
      )}

      <hr />

      {/* User Details */}
      {selectedUser && (
        <Suspense fallback={<div>Loading user details...</div>}>
          <UserDetails user={selectedUser} />
        </Suspense>
      )}
    </div>
  );
};

export default App;