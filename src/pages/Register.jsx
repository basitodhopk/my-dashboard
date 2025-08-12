import React from 'react'
import { Link } from 'react-router-dom'

export default function Register(){
  return (
    <div className="d-flex align-items-center justify-content-center" style={{minHeight:'80vh', background: "#1a1a1a", color: "#ffd600"}}>
      <div className="card p-4" style={{maxWidth:520, width:'100%', background: "#1a1a1a", color: "#ffd600", border: "1px solid #ffd600"}}>
        <h4 className="mb-3" style={{color: "#ffd600"}}>Register</h4>
        <form>
          <div className="row">
            <div className="col-12 mb-3">
              <label className="form-label" style={{color: "#ffd600"}}>Name</label>
              <input className="form-control" style={{background: "#1a1a1a", color: "#ffd600", borderColor: "#ffd600"}} />
            </div>
            <div className="col-12 mb-3">
              <label className="form-label" style={{color: "#ffd600"}}>Email</label>
              <input className="form-control" style={{background: "#1a1a1a", color: "#ffd600", borderColor: "#ffd600"}} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label" style={{color: "#ffd600"}}>Password</label>
              <input type="password" className="form-control" style={{background: "#1a1a1a", color: "#ffd600", borderColor: "#ffd600"}} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label" style={{color: "#ffd600"}}>Confirm</label>
              <input type="password" className="form-control" style={{background: "#1a1a1a", color: "#ffd600", borderColor: "#ffd600"}} />
            </div>
          </div>
          <button className="btn w-100 mt-2" style={{background: "#ffd600", borderColor: "#ffd600", color: "#1a1a1a"}}>Create Account</button>
        </form>
        <div className="mt-3 text-center">
          <Link to="/login" style={{color: "#ffd600"}}>Already have account?</Link>
        </div>
      </div>
    </div>
  )
}
