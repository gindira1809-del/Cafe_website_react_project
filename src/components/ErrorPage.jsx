import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

function ErrorPage() {
  const navigate=useNavigate();
  return (
    <div>
      <h1>404 Page not found </h1>
      <button onClick={()=>{navigate("/Home")}}><Link>goback</Link></button>
    </div>
  )
}
export default ErrorPage;