import { useState, useEffect } from "react"

export default function MessageRenderer({ userInput }) {
    const [conversation, setConversation] = useState('')

    useEffect(() => {
        const response = fetch('http://localhost:8000/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ userInput })
        })

    }, [userInput])

    return (
        <div>
            {/* {userInput} */}
        </div>
    )
}