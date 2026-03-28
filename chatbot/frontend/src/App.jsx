import { useState } from 'react'

import InputBox from './components/input-box/input-box'
import MessageRenderer from './components/message-renderer/message-renderer'

import './App.css'

function App() {
  const [conversation, setConversation] = useState([])
  const [error, setError] = useState('')

  if (error) {
      return (
          <div className='flex items-center justify-center h-screen'>
            <div className='bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg max-w-md text-center'>
              <p className='font-semibold text-lg mb-1'>Something went wrong!</p>
              <p className='text-sm'>Please refresh or contact site admin.</p>
            </div>
          </div>
      )
  }

  return (
    <div className='grid grid-cols-1 grid-rows-[1fr_auto] gap-4 p-4 h-screen overflow-hidden'>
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
      <InputBox
        getConversation={(conversation) => setConversation(conversation)}
        raiseError={(err) => setError(err)}
      />
    </div>
  )
}

export default App
