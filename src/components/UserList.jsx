import {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'

function UserList(){

const [users,setUsers]=useState([])
const [loading,setLoading]=useState(true)

useEffect(()=>{

fetch('https://jsonplaceholder.typicode.com/users')

.then(res=>res.json())

.then(data=>{

setUsers(data)
setLoading(false)

})

},[])

if(loading){

return(

<div>

<div className="navbar">
Users API
</div>

<h2 style={{marginTop:"40px"}}>
Loading data...
</h2>

</div>

)

}

return(

<div>

<div className="navbar">
API Users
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

<p>Company: {user.company.name}</p>

</div>

))

}

</div>

</div>

</div>

)

}

export default UserList