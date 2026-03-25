import React, { createContext, useState } from 'react';

// Create context
export const dataContext = createContext();
export let user={
  data:null,
  min_type:null,
  imgUrl:null
}
export let preUser={
  data:null,
  min_type:null,
  prompt:null,
  imgUrl:null
}

// Context Provider component
export default function UserContext({ children }) {
  const [startRes, setStartRes] = useState(false);
  let [popup,setPopup]=useState(false)
  let [input,setInput]=useState("");
  let [feature,setfeature]=useState("chat")
  let [showresult,setShowResult]=useState("")
  let [uploadedImage, setUploadedImage] = useState(null);
  let [preFeature,setpreFeature]=useState("chat")
let [prevInput, setprevInput] = useState("");



  const value = {
    startRes,
    setStartRes,
    popup,setPopup,
    input,setInput,
    feature,setfeature,
    showresult,setShowResult,
    uploadedImage, setUploadedImage,
    preFeature,setpreFeature,
    prevInput, setprevInput
  };

  return (
    <dataContext.Provider value={value}>
      {children}
    </dataContext.Provider>
  );
}
