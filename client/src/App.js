import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL;


function App() {
  //State to store the value from database
  const[people,setPeople]=useState([]);
  const[form,setForm]=useState({nmae:"", age:""});
  const[editId,setEditId] = useState(null);

  //Read from database
  useEffect(()=>{
    loadPeople();
  },[])

  const loadPeople=async()=>{
    const res=await axios.get(API);
    setPeople(res.data);
  };

  //Create Person
  const addPerson = async()=>{
    if(!form.name || !form.age)
      return alert("Enter the name and age!");
    const res = await axios.post(API,{name:form.name, age: Number(form.age)});
    setPeople([...people,res.data]);
    setForm({name:"", age:""})
  };

  //Start Edit function
  const startEdit=(p)=>{
    setEditId(p._id);
    setForm({name: p.name, age: p.age});
  }

  //Update Function
  const updatePerson = async() => {
    const res=await axios.put(`${API}/${editId}`,form)
    setPeople(people.map(p=> p._id === editId ? res.data : p));
    setEditId(null);
    setForm({name:"", age:""})
  };

  //Delete Function
  const deletePerson = async(id) => {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(p => p._id !== id));
  };

  return (
    <div>
      <h3>Mern Stack CRUD - Application</h3>
      <input type='text' placeholder='Enter Name' value={form.name} onChange={e=>setForm({...form,name: e.target.value})}/>
      <input type='number' placeholder='Enter Age' value={form.age} onChange={e=>setForm({...form,age: e.target.value})}/> 
      {editId ? (
        <button onClick={updatePerson}>Update</button>
      ):(
        <button onClick={addPerson}>Add</button>
      )}

      <hr/>
      {people.map(p=>(
        <div key={p._id}>
          <b>{p.name}</b> - {p.age}
          <button onClick={()=>startEdit(p)}>Edit</button>
          <button onClick={()=>deletePerson(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
