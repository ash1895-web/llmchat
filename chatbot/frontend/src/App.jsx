import { useState } from 'react'

import InputBox from './components/input-box/input-box'
import MessageRenderer from './components/message-renderer/message-renderer'

import './App.css'

function App() {
  const [userInput, setUserInput] = useState('')

  return (
    <div className='grid grid-cols-1 grid-rows-[4fr_1fr] gap-4 p-4 h-screen'>
      {
        !userInput &&
        <h1 className="flex items-center justify-center">
          Hello! How can I help you todayn?
        </h1>
      }
      {
        userInput &&
        <MessageRenderer userInput={userInput} />
      }
      <InputBox getUserInput={(input) => setUserInput(input)} />
    </div>
  )
}

export default App
