import './index.css'
import { useState } from 'react'
import RehearsalFormAdmin, { RehearsalFormAdminBetter } from './RehearsalForm/RehearsalFormAdmin'
import RehearsalFormCastAndCrew from './RehearsalForm/RehearsalFormCastAndCrew'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RehearsalFormAdmin />
      ======
      <RehearsalFormAdminBetter />
      <h1>CAST AND CREW:</h1>
      <RehearsalFormCastAndCrew />
    </>
  )
}

export default App
