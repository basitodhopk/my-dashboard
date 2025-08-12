import React from 'react'
import { Link } from 'react-router-dom'

export default function Login(){
  return (
    <div className="d-flex align-items-center justify-content-center" style={{minHeight:'80vh', background: "#1a1a1a", color: "#ffd600"}}>
      <div className="card p-4" style={{maxWidth:420, width:'100%', background: "#1a1a1a", color: "#ffd600", border: "1px solid #ffd600"}}>
        <h4 className="mb-3" style={{color: "#ffd600"}}>Login</h4>
        <form>
          <div className="mb-3">
            <label className="form-label" style={{color: "#ffd600"}}>Email</label>
            <input className="form-control" style={{background: "#1a1a1a", color: "#ffd600", borderColor: "#ffd600"}} />
          </div>
          <div className="mb-3">
            <label className="form-label" style={{color: "#ffd600"}}>Password</label>
            <input type="password" className="form-control" style={{background: "#1a1a1a", color: "#ffd600", borderColor: "#ffd600"}} />
          </div>
          <button className="btn w-100" style={{background: "#ffd600", borderColor: "#ffd600", color: "#1a1a1a"}}>Log in</button>
        </form>
        <div className="mt-3 text-center">
          <Link to="/register" style={{color: "#ffd600"}}>Create an account</Link>
        </div>
      </div>
    </div>
  )
}
