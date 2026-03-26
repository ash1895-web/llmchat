import { useState } from 'react'

import InputBox from './components/input-box/input-box'
import MessageRenderer from './components/message-renderer/message-renderer'

import './App.css'

function App() {
  const [conversation, setConversation] = useState([])

  return (
    <div className='grid grid-cols-1 grid-rows-[4fr_1fr] gap-4 p-4 h-screen'>
      {
        conversation.length === 0 &&
        <h1 className="flex items-center justify-center">
          Hello! How can I help you today?
        </h1>
      }
      {
        conversation.length > 0 &&
        <MessageRenderer conversation={conversation} />
      }
      <InputBox getConversation={(conversation) => setConversation(conversation)} />
    </div>
  )
}

export default App
