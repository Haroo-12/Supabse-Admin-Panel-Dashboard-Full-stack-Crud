import React from 'react'
import ClipLoader from "react-spinners/ClipLoader";

const Loader = ({loading = true , size = 40 , color = "#36d7b7"}) => {
  return (
    <div>
      <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center",
      height: "100%", 
      position : "absolute",
      width : "90%",
      top : 50,
      left : 45,
      //  position: 'relative', 
      //  top : 50,
      //  left : 50,
      //  bottom : 50,
      //  right : 50
      // zIndex: 10,
    }}>
      <ClipLoader
        loading={loading}
        size={size}
        color={color}
      />
    </div>
    </div>
  )
}

export default Loader
