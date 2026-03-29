export default function ToDo({task,isdone,time}){
    if(isdone){
      return(
        <li>Task:{task} Duration:{time}</li>
    )
    }
    else{
        return(
            <li>pending:{task} Duration:{time}</li>
        )
    }
}