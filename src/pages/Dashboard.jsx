import React from 'react'
import { useAuth } from '../context/AuthContext'


export default function Dashboard() {
const { user } = useAuth()


return (
<div className="max-w-4xl mx-auto p-6 bg-white rounded shadow mt-8">
<h2 className="text-2xl mb-4">Dashboard</h2>
{user ? (
<div>
<p><strong>Name:</strong> {user.displayName || user.email}</p>
<p><strong>Email:</strong> {user.email}</p>
</div>
) : (
<p>You are not logged in.</p>
)}
</div>
)
}