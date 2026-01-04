import { useState } from "react";

function Login(){

const [email,setEmail] = useState("srehaman");
const [password,setPassword] = useState("password");

    return (
        <div style={{backgroundColor: "black",display:"flex",justifyContent:"center",alignItems:'center',flexDirection:'column'}}>
            <div style={{backgroundColor:"white",borderRadius:"10px",padding:"20px",border:"1px solid black",width:"600px"}}>
                <h2 style={{color:'black',marginBottom:"10px"}}>Login</h2>
                <input type="email" value={email} placeholder="Email" style={{width:"90%",padding:"10px",marginBottom:"10px",borderRadius:"5px",border:"1px solid #ccc"}} 
                onChange={(value)=>setEmail(value.target.value)}/>
                <input type="password" value={password} placeholder="Password" style={{width:"90%",padding:"10px",marginBottom:"10px",borderRadius:"5px",border:"1px solid #ccc"}} 
                onChange={(value)=>setPassword(value.target.value)}/>
                <button style={{backgroundColor:"black", color:"white",borderRadius:"5px",padding:"10px"}} onClick={handleLogin} >Submit</button>
            </div>
        </div>
    );


 function handleLogin(){
    
 }  

}


export default Login;