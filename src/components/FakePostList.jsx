import {useState,useEffect} from 'react'
import axios from 'axios'
import {Link} from 'react-router-dom'

function FakePostList(){

const [posts,setPosts]=useState([])
const [filtered,setFiltered]=useState([])
const [loading,setLoading]=useState(true)

const fetchData=()=>{

setLoading(true)

axios.get('https://dummyjson.com/posts')

.then(res=>{

setPosts(res.data.posts)

setFiltered(res.data.posts)

setLoading(false)

})

}

useEffect(()=>{

fetchData()

},[])

const filterPosts=(userId)=>{

if(userId==="all"){

setFiltered(posts)

}
else{

setFiltered(

posts.filter(post=>post.userId==userId)

)

}

}

if(loading){

return(

<div>

<div className="navbar">
Fake API Posts
</div>

<h2 style={{marginTop:"40px"}}>
Loading posts...
</h2>

</div>

)

}

return(

<div>

<div className="navbar">
Fake API Posts
</div>

<div className="container">

<Link to="/">
<button className="back">
Back
</button>
</Link>

<br/>

<button className="btn api" onClick={fetchData}>
Refresh
</button>

<br/><br/>

<select
onChange={(e)=>filterPosts(e.target.value)}
style={{

padding:"10px",

borderRadius:"8px",

marginBottom:"20px"

}}

>

<option value="all">
All Users
</option>

<option value="1">User 1</option>

<option value="2">User 2</option>

<option value="3">User 3</option>

</select>

<div className="grid">

{

filtered.map(post=>(

<div key={post.id} className="card">

<h3>{post.title}</h3>

<p>{post.body}</p>

<p>User ID: {post.userId}</p>

</div>

))

}

</div>

</div>

</div>

)

}

export default FakePostList