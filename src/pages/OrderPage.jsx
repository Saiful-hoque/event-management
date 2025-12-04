import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


export default function OrderPage() {
const { id } = useParams()
const { user } = useAuth()
const [name, setName] = useState(user?.displayName || '')
const [email, setEmail] = useState(user?.email || '')
const [success, setSuccess] = useState(null)


const handleSubmit = (e) => {
e.preventDefault()
// Here you'd call your order API. We'll fake success.
setSuccess('Order placed successfully!')
}


return (
<div className="max-w-lg mx-auto p-6 bg-white rounded shadow mt-8">
<h2 className="text-2xl mb-4">Order for Event #{id}</h2>
{success && <div className="text-green-600 mb-3">{success}</div>}
<form onSubmit={handleSubmit} className="flex flex-col gap-3">
<input className="p-3 border" value={name} onChange={e => setName(e.target.value)} placeholder="Full name" />
<input className="p-3 border" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
<button className="bg-green-600 text-white py-2 rounded">Confirm Order</button>
</form>
</div>
)
}