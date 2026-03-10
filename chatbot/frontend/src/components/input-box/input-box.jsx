import { useState } from "react"

export default function InputBox(props) {
    const [userInput, setUserInput] = useState('')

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
                onClick={() => {
                    props.getUserInput({'role': 'user', 'content': userInput})
                    setUserInput('')
                }}
            >
                Send
            </button>
        </div>
    )
}