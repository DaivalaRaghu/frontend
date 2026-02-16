import { useEffect, useState } from "react";
import API from "../api";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function EditInsurance() {
  const { id } = useParams();
  const [form, setForm] = useState({ title:"", price:0 });

  useEffect(()=>{
    API.get("/insurance").then(r=>{
      const f = r.data.find(x=>x._id===id);
      if(f) setForm(f);
    });
  },[id]);

  const save = async () => {
    await API.put("/insurance/"+id, form);
    window.location="/dashboard";
  };

  return (
    <>
      <Navbar/>
      <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
      <input value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/>
      <button onClick={save}>Update</button>
    </>
  );
}
