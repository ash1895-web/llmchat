import { useState, useEffect } from "react"

export default function MessageRenderer({ conversation }) {
    return (
        <div>
            {conversation.map((message, index) => (
                <div
                    key={index}
                    className={`my-2 p-4 rounded-lg ${message.role === 'user' ? 'bg-blue-100 self-end' : 'bg-gray-100 self-start'}`}
                >
                    {message.content}
                </div>
            ))}
        </div>
    )
}