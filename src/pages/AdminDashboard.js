import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [insurances, setInsurances] = useState([]);

  const fetchData = async () => {
    try {
      const usersRes = await API.get("/admin/users");
      const insRes = await API.get("/admin/insurances");

      setUsers(usersRes.data || []);
      setInsurances(insRes.data || []);
    } catch (err) {
      console.error("ADMIN FETCH ERROR:", err);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    await API.delete(`/admin/users/${id}`);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Admin Panel 👑</h2>

      {/* USERS */}
      <div className="card p-3 mt-3">
        <h4>All Users</h4>

        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          users.map((u) => (
            <div key={u._id} className="d-flex justify-content-between border-bottom py-2">
              <div>
                <strong>{u.name}</strong> — {u.email} ({u.role})
              </div>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteUser(u._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* INSURANCES */}
      <div className="card p-3 mt-3">
        <h4>All Insurances</h4>

        {insurances.length === 0 ? (
          <p>No insurances found</p>
        ) : (
          insurances.map((i) => (
            <div key={i._id} className="border-bottom py-2">
              <strong>{i.title}</strong> — ₹{i.amount}
              <br />
              User: {i.user?.name} ({i.user?.email})
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
