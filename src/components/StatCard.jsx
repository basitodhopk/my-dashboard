import React from 'react'

export default function StatCard({title, value, children, className='', style={}}){
  return (
    <div className={`stat-card card ${className}`} style={style}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <div className="h2 mb-1" style={{color: 'inherit'}}>{value}</div>
            <div className="text-muted" style={{color: 'inherit', opacity: 0.7}}>{title}</div>
          </div>
          <div className="icon" style={{color: 'inherit'}}>{children}</div>
        </div>
      </div>
    </div>
  )
}
