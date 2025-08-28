import React from 'react';
import { useForm } from 'react-hook-form';

const UserForm = ({ onAddUser }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    onAddUser(data);
    reset(); // Reset form fields after submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register('name', { required: 'Name is required' })}
        placeholder="Name"
      />
      {errors.name && <p>{errors.name.message}</p>}

      <input
        {...register('email', { required: 'Email is required' })}
        placeholder="Email"
      />
      {errors.email && <p>{errors.email.message}</p>}
      
      <input
        {...register('username', { required: 'Username is required' })}
        placeholder="Username"
      />
      {errors.username && <p>{errors.username.message}</p>}

      <button type="submit">Add User</button>
    </form>
  );
};

export default UserForm;