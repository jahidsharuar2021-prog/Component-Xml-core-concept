
import './App.css'

function App() {

  return (
    <>

     <h1>vite + React</h1>
     <Person></Person>
     <Sports></Sports>
     <Person></Person>
     <Person></Person>
     <Sports></Sports>
     <Animals></Animals>

    </>
  )
}

// create componet
 function Person(){
 const age=17;
 const name='Jolil';
  return(
    <p>I am a person:{name}  age:{age}</p>
  )
 }

 function Animals(){
  return(
    <p>cat</p>
  )
 }

 function Sports(){
  return(
    <div>
     <h3>Cricket</h3>
     <ul>
      <li>kola</li>
      <li>komola</li>
     </ul>
     <p>playing and losing</p>
    </div>
  )
 }

export default App
