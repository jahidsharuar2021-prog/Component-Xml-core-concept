
import './App.css'

function App() {

  return (
    <>

     <h1>React Core Concept</h1>
     <Student></Student>
     <Person></Person>
     <Developer name="Mozumder" tech="js"></Developer>
     <Developer name="Jahid Hasan" tech="React"></Developer>
     <Developer name="Shabana" tech="java"></Developer>

    </>
  )
}

// create componet

function Developer(props){
  console.log(props);
  return(
    <div style={{
      border:'2px solid green',
      borderRadius:'20px',
      padding:'10px',
      
    }}>
      <h3>Developer:{props.name}</h3>
      <p>Technology: {props.tech}</p>
    </div>
  )
}


function Student(){
  return(
    <div className='student'>
      <p>Name:</p>
      <p>Dept:</p>
    </div>
  )
}


 function Person(){
 const age=17;
 const name='Jolil';
 const personStyle={
  color:'red',
 }
  return(
    <div className='student'><p style={personStyle}>I am a person:{name}  age:{age}</p></div>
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
