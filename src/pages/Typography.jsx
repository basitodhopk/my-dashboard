import React from 'react'
export default function Typography(){
  return (
    <div className="container">
      <h3 style={{color: "var(--purple)"}}>Typography</h3>
      <p className="lead" style={{color: "var(--muted)"}}>This page shows font styles and headings.</p>
      <h1 style={{color: "var(--blue)"}}>Heading 1</h1>
      <h2 style={{color: "var(--purple)"}}>Heading 2</h2>
      <p style={{color: "var(--muted)"}}>Sample paragraph to demonstrate body text.</p>
    </div>
  )
}
