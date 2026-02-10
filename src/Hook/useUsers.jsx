import { useState, useEffect } from "react";
import { fetchUsersService } from "../Services/usersApi";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      
      try {
        const fetchedUsers = await fetchUsersService();
        setUsers(fetchedUsers);
      } catch (e) {
        setError("Something went wrong loading users:");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);
  
  useEffect (()=> {
    const timerId = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timerId);
  }, [search])

  const usersFiltered = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLocaleLowerCase()), 
  );


  return {
    users: usersFiltered,
    loading,
    error,
    search,
    setSearch,
  };
}
