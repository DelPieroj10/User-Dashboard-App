import { useUsers } from "./Hook/useUsers";
import { useState } from "react";
import { UserCard } from "./Components/userCard";
import { UserModal } from "./Components/userModal";

export default function UserDashboardApp() {
  const { users, loading, error, search, setSearch } = useUsers();
  const [selectedUser, setSelectedUser] = useState(null);

  const handleOpenModal = (user) => {
    setSelectedUser(user);
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
  };

  return (
    <main className="user-container container">
      <h1> User Dashboard App </h1>
      <hr />

      <div className="user_search mb-3">
        <input
          className="form-control"
          type="search"
          placeholder="Search by name..."
          value={search}  
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>loading more users...</p>}

      {error && <p className="error"> {error} </p>}

      <ul className="user-list">
        {users.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => handleOpenModal(user)}
          />
        ))}
      </ul>

      {selectedUser && (
        <UserModal
          user = {selectedUser}
          onClose = {handleCloseModal}
        />
      )}

      {!loading && users.length === 0 && <p className="loading-error">No users found 😥</p>}
    </main>
  );
}
