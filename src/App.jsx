import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries'

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {

  return (
    <>
          <Suspense fallback={<h1>Loading Countries...</h1>}>
            <Countries CountriesPromise={countriesPromise} />
          </Suspense>
    </>
  )
}

export default App
