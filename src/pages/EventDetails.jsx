import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import Loading from '../components/Loading'


export default function EventDetails() {
const { id } = useParams()
const [event, setEvent] = useState(null)
const [loading, setLoading] = useState(true)


useEffect(() => {
axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
.then(res => setEvent({ id: res.data.id, title: res.data.title, body: res.data.body, date: '12 Jan 2025', location: 'Dhaka' }))
.catch(() => {})
.finally(() => setLoading(false))
}, [id])


if (loading) return <Loading />
if (!event) return <div className="p-6">Event not found</div>


return (
<div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-8">
<h2 className="text-2xl mb-2">{event.title}</h2>
<p className="text-sm text-gray-600 mb-4">{event.date} • {event.location}</p>
<p className="mb-4">{event.body}</p>
<Link to={`/order/${event.id}`} className="bg-blue-600 text-white px-4 py-2 rounded">Book Now</Link>
</div>
)
}