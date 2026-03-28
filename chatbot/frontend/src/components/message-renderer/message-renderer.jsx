import { useEffect, useRef } from 'react'
import Markdown from 'react-markdown';

export default function MessageRenderer({ conversation }) {
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [conversation])

    return (
        <div className="flex flex-col overflow-y-auto">
            {conversation.map((message, index) => (
                <div
                    key={index}
                    className={`my-2 p-4 w-fit rounded-lg ${message.role === 'user' ? 'bg-blue-100 self-end' : 'bg-gray-100 self-start'}`}
                >
                    <Markdown>{message.content}</Markdown>
                </div>
            ))}
            <div ref={messagesEndRef} />
        </div>
    )
}