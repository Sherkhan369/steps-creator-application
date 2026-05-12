import { useState } from 'react'
import './index.css'
import './App.css'
const liststyle = {
  listStyle: 'none',
  display: 'flex',
  justifyContent: 'space-around',
}
const li_style = {
  width: '50px',
  height: '50px',
  borderRadius: '50%',
  backgroundColor: 'gray',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}

const data = [
  'Step: 1 Learn React',
  'Step: 2 Earn from development',
  'Step: 3 Invest your income'
]
function App() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
   <>
   <ul style={liststyle}>
    <li style={
      {
        ...li_style,
        backgroundColor: currentStep === 1 ? 'blue' : 'gray',
        color: 'white',
        
      }
    }>1</li>
    <li style={
      {
        ...li_style,
        backgroundColor: currentStep === 2 ? 'blue' : 'gray',
        color: 'white',
        
      }
    }>2</li>
    <li style={
      {
        ...li_style,
        backgroundColor: currentStep === 3 ? 'blue' : 'gray',
        color: 'white',
      }
    }>3</li>
   </ul>
   <h1>{data[currentStep - 1]}</h1>
   <div style={{display: 'flex', justifyContent: 'space-around', marginTop: '100px'}}>
    <button style={{backgroundColor: 'blue', color: 'white', width: '100px', height: '40px', border: 'none', borderRadius: '5px'}} onClick={()=> currentStep > 1 ? setCurrentStep(currentStep - 1) : setCurrentStep(3)}>Previous</button>
    <button style={{backgroundColor: 'blue', color: 'white', width: '100px', height: '40px', border: 'none', borderRadius: '5px'}} onClick={()=> currentStep < 3 ? setCurrentStep(currentStep + 1) : setCurrentStep(1)}>Next</button>
   </div>
   </>
  );
}

export default App
