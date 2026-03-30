
import './App.css'
import Todo from './Todo.jsx';
import Actor from './Actor.jsx';
import Singer from './Singer.jsx';
import Library from './Library.jsx';
function App() {
  // const time=50;
  const actors=['Bappa Raj','Omar sunny','Salman Shah','Jasim','Anwar']
   const singers=[
    {id:1, name:'Dr.Mahfuz',age:68},
    {id:2, name:'Tahsan',age:45},
    {id:3, name:'shuvro Dev',age:57},
   ];

   const books=[
    {id:1,name:'physics',price:250},
    {id:2,name:'chemistry',price:350},
    {id:3,name:'Biology',price:350},
   
   ]
  return (
    <>
     <h1>React core concept</h1>
     <Library books={books}></Library>
     {/* {
      actors.map(actor=> <Actor actor={actor}></Actor>)
     }; */}
     {
      singers.map(singer=> <Singer key={singer.id} singer={singer} ></Singer>)
     }

    {/* <h1>React core concept</h1>
    <Todo task="Learn React" isdone={true} time={time}></Todo>
    <Todo task="Learn React" isdone={true} ></Todo>
    <Todo task="Take shower" isdone={true} ></Todo>
    <Todo task="Js revesion" isdone={false} time={50} ></Todo> */}
   



     {/* <h1>React Core Concept</h1>
     <Student></Student>
     <Person></Person>
     <Developer name="Mozumder" tech="js"></Developer>
     <Developer name="Jahid Hasan" tech="React"></Developer>
     <Developer name="Shabana" tech="java"></Developer>
     <Player name="sakib Khan" run="50"></Player>
     <Salami event="choto Eid" tka="500"></Salami>
     <Salami event="choto Eid" ></Salami> */}
    </>
  )
}

// create componet

function Salami({event,tka=0}){
  return(
    <div className='student'>
      <p>salami:{event}</p>
      <p>Amount:{tka}</p>
    </div>
  )
}

function Player({name,run}){
 
  return(
    <div className='student'>
      <h3>name:{name}</h3>
      <p>runs:{run}</p>
    </div>
  )
}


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
