import { Link } from "react-router";

function HomePage(){
  return(
    <>
    <h1 style={{ backgroundColor: 'red', color: 'white', fontSize: '23px'}}>Home Page</h1>
    <Link to='/Login'>Login</Link>
    <Link to='/register'>Register</Link>
    </>
  )
};


export default HomePage;