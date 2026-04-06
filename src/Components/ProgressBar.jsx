import { useState } from "react"

const ProgressBar = ()=>{
    const [percentage, setPercentage] = useState(null)

    const addProgress = (e)=>{
      const value = e.target.value
      if(value===NaN || value>100){
        return
      }
      setPercentage(value)
    }
    return(
        <div>
            <h2>It is progress bar</h2>
             <input value={percentage} onChange={addProgress}  type="number" style={{padding:12}} placeholder="Enter progress"/>
             <div style={{
                display:'flex',
                justifyContent:'center'
             }}>
             <div 
             style={{
                margin:12, 
                borderWidth:2, 
                borderColor:'cadetblue',
                borderStyle:'solid',
                width:'60%',
                height:50,
                }}>
                {percentage &&
                  <div style={{
                    height:50,
                    backgroundColor:'blue',
                    width:`${percentage}%`,
                    alignContent:'center',
                    transition: 'width 0.5s ease-in'
                    }}>
                    <p style={{padding:0,margin:0,color:'#fff'}}>{percentage}%</p>
                 </div>  
                }
             </div>
             </div>
        </div>
    )
}

export default ProgressBar