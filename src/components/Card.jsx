import React from 'react'
import { Link } from 'react-router-dom'


export default function Card({ event }) {
return (
<div className="bg-white p-4 rounded shadow hover:shadow-lg">
<h3 className="text-lg font-semibold mb-1">{event.title}</h3>
<p className="text-sm text-gray-600">{event.date} • {event.location}</p>
<div className="mt-3 flex justify-between items-center">
<Link to={`/events/${event.id}`} className="text-blue-600">View Details</Link>
<Link to={`/order/${event.id}`} className="bg-blue-600 text-white px-3 py-1 rounded">Book</Link>
</div>
</div>
)
}