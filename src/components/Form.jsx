function Form({userInput,setUserInput}){
    return(
     <div className="flex items-center justify-center">
        <input type="text" onChange={setUserInput} className="border border-b-black rounded-md p-2 m-10"/>
         </div>
       
    
    )
}
export default Form