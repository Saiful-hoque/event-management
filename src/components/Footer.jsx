import React from 'react'


export default function Footer() {
return (
<footer className="bg-gray-900 text-gray-300 p-4 mt-8">
<div className="max-w-6xl mx-auto text-center">© {new Date().getFullYear()} Event Management</div>
</footer>
)
}