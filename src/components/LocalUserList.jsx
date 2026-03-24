import {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'

function LocalUserList(){

const [users,setUsers]=useState([])

useEffect(()=>{

fetch('/users.json')

.then(res=>res.json())

.then(data=>setUsers(data))

},[])

return(

<div>

<div className="navbar">
Local Users
</div>

<div className="container">

<Link to="/">
<button className="back">
Back
</button>
</Link>

<div className="grid">

{

users.map(user=>(

<div key={user.id} className="card">

<h3>{user.name}</h3>

<p>Email: {user.email}</p>

<p>Phone: {user.phone}</p>

</div>

))

}

</div>

</div>

</div>

)

}

export default LocalUserList