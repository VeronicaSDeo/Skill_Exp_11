import {Link} from 'react-router-dom'

function Dashboard(){

return(

<div>

<div className="navbar">
React API Dashboard
</div>

<div className="container">

<Link to="/local">
<button className="btn local">
Local Users
</button>
</Link>

<Link to="/users">
<button className="btn api">
Users API
</button>
</Link>

<Link to="/posts">
<button className="btn fake">
Fake Posts
</button>
</Link>

</div>

</div>

)

}

export default Dashboard