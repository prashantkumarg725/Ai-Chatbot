import React from 'react'
import { useContext } from 'react'
import { dataContext, preUser } from '../context/userContext'

function Chat() {
  let{input,setInput,prevInput,setprevInput,showresult,setShowResult,feature,setfeature,preFeature,setpreFeature}=useContext(dataContext)
  return (
    <div className="chat-page">
        <div className="user">

          {preFeature=="upimg"?<>        <img src={preUser.imgUrl} alt="" />
        <span>{preUser.prompt}</span></>: <span>{preUser.prompt}</span>}

        </div>
        <div className="ai">
           {preFeature=="genimg"
           ?
           <>
           <img src={preUser.imgUrl} alt="" />
           {!showresult?<span>Loading....</span>:<span>{showresult}</span>}
           </>
           : !showresult
           ?
           <span>Loading....</span>:<span>{showresult}</span>}
        </div>
    </div>
  )
}

export default Chat