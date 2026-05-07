import React from 'react';

const UserInfoSidebar = ({ user = {} }) => {
  const { name = 'User', status = 'Available', contact = 'N/A' } = user;

  return (
    <aside className="user-info-sidebar">
      <h2>User Info</h2>
      <p>Name: {name}</p>
      <p>Status: {status}</p>
      <p>Contact: {contact}</p>
      <button>Start Video Call</button>
      <button>Call</button>
    </aside>
  );
};

export default UserInfoSidebar;