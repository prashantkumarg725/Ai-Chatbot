import React, { useContext } from 'react'
import "../App.css"
import { RiAiGenerate2 } from "react-icons/ri";
import { IoCloudUploadOutline } from "react-icons/io5";
import { CiChat1 } from "react-icons/ci";
import { FaPlus } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa";
import { dataContext, preUser, user } from '../context/userContext';
import Chat from './Chat';
import { generateReponse } from '../Gemini';
import { query } from '../huggingface';

export default function Home() {
  let {
    startRes, setStartRes,
    popup, setPopup,
    input, setInput,
    feature, setfeature,
    showresult,setShowResult,
    uploadedImage, setUploadedImage,
    preFeature,setpreFeature
  } = useContext(dataContext);

  function handleImage(e) {
    setfeature("upimg");
    let file = e.target.files[0];
    if (!file) return;

    let reader = new FileReader();
    reader.onloadend = (event) => {
      let base64 = event.target.result.split(",")[1]; // ✅ FIXED LINE
      user.data = base64;
      user.min_type = file.type;
      user.imgUrl = `data:${user.min_type};base64,${user.data}`;
      console.log("Image loaded:", user.imgUrl); // optional
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStartRes(true);
    setpreFeature(feature)
    setfeature("chat")
    setShowResult("")
    preUser.data = user.data;
    preUser.min_type = user.min_type;
    preUser.imgUrl = user.imgUrl;
    preUser.prompt = input;
    setInput(" ");
    let result = await generateReponse(preUser);
   setShowResult(result)
   
    user.data = null
      user.min_type = null
      user.imgUrl = null
  }
async function handleGenerateImage(){
  setStartRes(true)
  setpreFeature(feature)
  preUser.prompt=input
   let result = await query();
console.log(result);
setfeature("chat");

}
  return (
    <div className='Home'>
      <nav>
        <div className="nav" onClick={()=>{
          setStartRes(false)
          setfeature("chat")
        }}>Smart AIBot</div>
      </nav>

      <input type="file" accept="image/*" hidden id="inputImage" onChange={handleImage} />

      {!startRes ? (
        <div className="hero">
          <span id='tag'>What can I help </span>
          <div className="cate">
            <div className="upimage" onClick={() => document.getElementById('inputImage').click()}>
              <IoCloudUploadOutline />
              <span>Upload Image</span>
            </div>
            <div className="genimage" onClick={() => setfeature("genImage")}>
              <RiAiGenerate2 />
              <span>Generate Image</span>
            </div>
            <div className="chat" onClick={() => setfeature("chat")}>
              <CiChat1 />
              <span>Let's Chat</span>
            </div>
          </div>
        </div>
      ) : (
        <Chat />
      )}

      <form className='input-box' onSubmit={(e) => {
        e.preventDefault();
        if (input) {
          if(feature=="genimg"){
            handleGenerateImage()
          }
          else{
          handleSubmit(e)
          }
          };
      }}>
        {popup ? (
          <div className="popup">
            <div className="select-up" onClick={() => {
               setPopup(false)
               setfeature("chat")
              document.getElementById('inputImage').click()}}>
              <IoCloudUploadOutline />
              <span>Upload Image</span>
            </div>
            <div className="select-gen" onClick={() => {
              setPopup(false)
              setfeature("genImage")}}>
              <RiAiGenerate2 />
              <span>Generate Image</span>
            </div>
          </div>
        ) : null}

        <div id='add' onClick={() => setPopup(prev => !prev)}>
          {feature === "genImage" ? <RiAiGenerate2 id='genImg' /> : <FaPlus />}
        </div>
        <input type="text" placeholder='Ask Something' onChange={(e) => setInput(e.target.value)} value={input} />
        {input && (
          <button id='submit' type='submit'>
            <FaArrowUp />
          </button>
        )}
      </form>
    </div>
  )
}
