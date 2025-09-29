import { createContext, useState } from "react";
import { runGemini } from "../gemini";

export const Context = createContext();

const ContextProvider = (props) => {
   
  const[input,setInput] = useState("");
  const[recentPrompt,setRecentPrompt] = useState("");
  const[previousPrompts,setPreviousPrompts]=useState([]);
  const[showResult,setShowResult]=useState(false);
  const[loading,setLoading]=useState(false);
  const[resultData,setResultData]=useState("");

  const delayPara = (index,nextWord) => {
    setTimeout(()=> {
      setResultData(prev=>prev+nextWord);
    },75*index)
  }



  const onSent = async (prompt) => {
    setResultData("")
    setLoading(true)
    setShowResult(true)
    let currentprompt;
    if(prompt !== undefined) {
    //   response = await runGemini(prompt);
    //   setRecentPrompt(prompt);
        currentprompt = prompt;
    }
    else{
        // setPreviousPrompts(prev=>[...prev,input])
        // setRecentPrompt(input);
        // response = await runGemini(input);
        currentprompt = input;
        
    }
    // setRecentPrompt(input)
    setPreviousPrompts(prev=>[...prev,currentprompt])
    setRecentPrompt(currentprompt);
    const response = await runGemini(currentprompt);
    setLoading(false);
    setInput("");
    console.log("Gemini Response:", response);
    const responseArray = response.split("**");
    let newResponse="";
    for(let i=0;i < responseArray.length;i++){
        if(i == 0 || i%2 !== 1){
            newResponse += responseArray[i];
        }
        else{
            newResponse += `<strong>${responseArray[i]}</strong>`;
        }
    }
    let newResponse2 = newResponse.split("*").join("<br>")
     
    let newResponseArray = newResponse2.split(" ")
    for(let i=0; i<newResponseArray.length;i++){
        {
            const nextWord = newResponseArray[i]
            delayPara(i,nextWord+" ")
        }
    }
    
    // setResultData(newResponse2)
    setLoading(false)
    setInput("")


  };

  // Example call
//   onSent("What is ReactJS?");

  const contextValue = {
    previousPrompts,
    setPreviousPrompts,
    onSent,
    // loadPrompt,
    setRecentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput
  }
  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
