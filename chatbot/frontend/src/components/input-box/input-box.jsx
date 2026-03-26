import { useEffect, useState, useRef } from "react"

export default function InputBox(props) {
    const [userInput, setUserInput] = useState('')
    const [conversation, setConversation] = useState([])
    const awaitingReplyRef = useRef(false)

    const addUserInputToConversation = () => {
        setConversation([...conversation, { role: 'user', content: userInput }])
        setUserInput('')
    }

    const updateChatWithAssistantResponse = (reply) => {
        setConversation(reply)
    }

    const getReply = () => {
        addUserInputToConversation()
        awaitingReplyRef.current = true
    }

    useEffect(() => {
        if (awaitingReplyRef.current) {
            awaitingReplyRef.current = false
            const fetchReply = async () => {
                const response = await fetch('/api/chat/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify( conversation )
                })

                const data = await response.json()
                updateChatWithAssistantResponse(data);
            }
            fetchReply()
        }
    }, [conversation])

    useEffect(() => {
        if (conversation) {
            props.getConversation(conversation)
        }
    }, [conversation])

    return (
        <div className="flex items-center justify-center">
            <textarea 
                placeholder="Type your message here..."
                className="w-96 px-4 py-3 text-lg border rounded-lg"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
            />
            <button 
                className="ml-4 px-4 py-3 bg-blue-500 text-white rounded-lg"
                onClick={() => getReply()}
            >
                Send
            </button>
        </div>
    )
}