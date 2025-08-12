import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { FaUserLock } from 'react-icons/fa';
import { faker } from '@faker-js/faker';

const Users = () => {
  const [fakeUsers, setFakeUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editRole, setEditRole] = useState("");

  useEffect(() => {
    // Generate 5 fake users
    const users = Array.from({ length: 5 }, () => ({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      avatar: faker.image.avatar(),
      role: faker.helpers.arrayElement(["Admin", "User"]) // Random role
    }));
    setFakeUsers(users);
  }, []);

  // Delete user
  const handleDelete = (id) => {
    setFakeUsers(prev => prev.filter(user => user.id !== id));
  };

  // Start editing
  const handleEdit = (user) => {
    setEditingUserId(user.id);
    setEditName(user.name);
    setEditEmail(user.email);
    setEditRole(user.role);
  };

  // Save updated user
  const handleSave = (id) => {
    setFakeUsers(prev =>
      prev.map(user =>
        user.id === id
          ? { ...user, name: editName, email: editEmail, role: editRole }
          : user
      )
    );
    setEditingUserId(null);
  };

  return (
    <div className="container">
      <h3>Random Users</h3>

      <div className="d-flex gap-3 flex-wrap mt-3">
        <form>
          <NavLink
            to="/users"
            className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
            style={({ isActive }) => ({
              color: isActive ? "#1a1a1a" : "#ffd600",
              background: isActive ? "#ffd600" : "transparent",
              fontWeight: isActive ? "bold" : "normal",
              display: "flex",
              alignItems: "center",
              gap: 10
            })}
          >
            <FaUserLock style={{ fontSize: 18 }} />
            Add Users
          </NavLink>
        </form>
      </div>

      {/* Display fake users */}
      <div className="mt-4">
        {fakeUsers.map(user => (
          <div
            key={user.id}
            className="d-flex align-items-center gap-3 border p-2 rounded mb-2 justify-content-between"
          >
            <div className="d-flex align-items-center gap-3">
              <img src={user.avatar} alt={user.name} className="rounded-circle" width="50" height="50" />
              {editingUserId === user.id ? (
                <div>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="form-control mb-1"
                  />
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="form-control mb-1"
                  />
                  <select
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="form-control"
                  >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
              ) : (
                <div>
                  <h6 className="mb-0">{user.name}</h6>
                  <small>{user.email}</small>
                  <br />
                  <span className="badge bg-secondary">{user.role}</span>
                </div>
              )}
            </div>

            <div className="d-flex gap-2">
              {editingUserId === user.id ? (
                <button
                  onClick={() => handleSave(user.id)}
                  className="btn btn-success btn-sm"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => handleEdit(user)}
                  className="btn btn-primary btn-sm"
                >
                  Edit
                </button>
              )}
              <button
                onClick={() => handleDelete(user.id)}
                className="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
