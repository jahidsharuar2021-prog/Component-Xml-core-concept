// export default function ToDo({task,isdone,time}){
//     if(isdone){
//       return(
//         <li>Task:{task} Duration:{time}</li>
//     )
//     }
//     else{
//         return(
//             <li>pending:{task} Duration:{time}</li>
//         )
//     }
// }


// export default function ToDo({task,isdone,time=0}){
//     return isdone?<li>Done:{task} time:{time}</li>:
//     <li>Not done:{task}</li>
// }

// if condition true hoy====&& use hoy
// export default function ToDo({task,isdone,time=0}){
//      return isdone && <li>Done:{task} time:{time}</li>
  
//  }

// if condition false hoy====|| use hoy
// export default function ToDo({task,isdone,time=0}){
//      return isdone || <li>Done:{task} time:{time}</li>
  
//  }

//conditonal rendering :6 use variable

 export default function ToDo({task,isdone,time}){
    const displayTime=time ? time:100; 
    let listItem;

    if(isdone){
      listItem=<li>Task:{task} Duration:{displayTime}</li>
     }
    else{
      listItem=<li>pending:{task} Duration:{displayTime}</li>
        }
        return listItem;
    }