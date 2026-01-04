import { useState } from "react";
import axios from "axios";
function Register(){
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

  return (
        <div style={{backgroundColor: "black",display:"flex",justifyContent:"center",alignItems:'center',flexDirection:'column'}}>
            <div style={{backgroundColor:"white",borderRadius:"10px",padding:"20px",border:"1px solid black",width:"600px"}}>
                <h2 style={{color:'black',marginBottom:"10px"}}>Register</h2>
                <input type="email" value={email} placeholder="Email" style={{width:"90%",padding:"10px",marginBottom:"10px",borderRadius:"5px",border:"1px solid #ccc"}} 
                onChange={(value)=>setEmail(value.target.value)}/>
                <input type="password" value={password} placeholder="Password" style={{width:"90%",padding:"10px",marginBottom:"10px",borderRadius:"5px",border:"1px solid #ccc"}} 
                onChange={(value)=>setPassword(value.target.value)}/>
                <button style={{backgroundColor:"black", color:"white",borderRadius:"5px",padding:"10px"}} onClick={handleRegiser} >Register</button>
            </div>
        </div>
  );
  
  async function handleRegiser() {
    const payload = {
      email: email,
      password: password
    };
    try {
        const response = await axios.post("https://reqres.in/api/register", payload);
        console.log("Registration successful:", response.data);
    } catch (error) {
      console.error("Registration failed:", error);
    }
  }
}

export default Register;