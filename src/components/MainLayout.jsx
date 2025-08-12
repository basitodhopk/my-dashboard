import React from 'react'
import { Outlet } from 'react-router-dom'
import Topbar from './Topbar'
import Sidebar from './Sidebar'

export default function MainLayout() {
  return (
    <div
      className="app-root d-flex"
      style={{
        background: "linear-gradient(135deg, #1a1a1a 0%, #ffd600 100%)",
        minHeight: "100vh"
      }}
    >
      <Sidebar />
      <div className="content-area flex-grow-1">
        <Topbar />
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
