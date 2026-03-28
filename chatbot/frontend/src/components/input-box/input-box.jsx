import { useEffect, useState, useRef } from "react"

export default function InputBox(props) {
    const [userInput, setUserInput] = useState('')
    const [conversation, setConversation] = useState([])
    const [isLoading, setIsLoading] = useState(false)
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

    const handleKeyDown = (e) => {
        if (isLoading || userInput.trim() === '') {
            return
        }

        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            getReply()
        }
    }

    useEffect(() => {
        if (awaitingReplyRef.current) {
            awaitingReplyRef.current = false
            const fetchReply = async () => {
                try {
                    setIsLoading(true)
                    const response = await fetch('/api/chat/', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ conversation })
                    })

                    const data = await response.json()
                    updateChatWithAssistantResponse(data);
                } catch (error) {
                    props.raiseError(error.message);
                } finally {
                    setIsLoading(false)
                }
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
        <div className="flex flex-col items-center justify-center">
            {
                isLoading &&
                <div className="flex gap-1 px-3 py-3 mb-4 bg-gray-200 rounded-xl">
                    <div className="w-2 h-2 rounded-full bg-gray-800 animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-800 animate-pulse [animation-delay:200ms]"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-800 animate-pulse [animation-delay:400ms]"></div>
                </div>
            }
            <div className="flex items-center">
                <textarea
                    placeholder="Type your message here..."
                    className="w-96 px-4 py-3 text-lg border rounded-lg"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e)}
                    autoFocus={true}
                />
                <button
                    className="ml-4 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
                    disabled={isLoading || userInput.trim() === ''}
                    onClick={() => getReply()}
                >
                    Send
                </button>
            </div>
        </div>
    )
}