import { useEffect, useState } from "react";
import API from "../api";



export default function Admin() {
  const [users,setUsers]=useState([]);

  useEffect(()=>{ API.get("/admin/users").then(r=>setUsers(r.data)); },[]);

  return (
    <>
      
      <h2>Users</h2>
      {users.map(u=><p key={u._id}>{u.email} ({u.role})</p>)}
    </>
  );
}
