import { useEffect, useState } from "react";
import "./App.css";

function App() {
  let string = "|a lazy brown fox jumps over the lazy dog".split("");
  const [data, setData] = useState(string);
  const [counter, setCounter] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [flag, setFlag] = useState(null);

  useEffect(() => {
    const handleKeyPress = (event) => {
      // if (/^[a-zA-Z]$/.test(event.key) || event.key == " ") {
      //   setData((prev) => {
      //     const temp = [...prev];
      //     let index = temp.indexOf("|");

      //     if (temp[index + 1] == event.key) {
      //       setFlag(1);
            
      //       if(flag == 1 && temp[index + 1] == " "){
      //         setCorrect(prev => prev + 1);
      //       }

      //       temp.splice(index + 1, 0, temp.splice(index, 1)[0]);
      //       return temp;
      //     } else {
      //       setFlag(0);
            
      //       if (data[index + 1] != " " && event.key != " ")
      //         temp.splice(index + 1, 0, temp.splice(index, 1)[0]);
      //       return temp;
      //     }
      //   });
      // }

     if (/^[a-zA-Z]$/.test(event.key) || event.key === " ") {
  setData((prev) => {
    const temp = [...prev];
    let index = temp.indexOf("|");

    if (temp[index + 1] === event.key) {
      console.log("inside")
      setFlag(0); // reset on correct
      temp.splice(index + 1, 0, temp.splice(index, 1)[0]);
    } else {
      if(flag == 0 || flag == null){
        setFlag(prev => (prev ?? 0) + 1); // increment
        setWrong(prev => prev + 1);
      }
    }
    return temp;
  });
}

    };
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  return (
    <div className="App">
      <h3>Word Typed = {counter}</h3>
      <h3>Correct = {correct}</h3>
      <h3>Wrong = {wrong}</h3>
      <div className="word-div">
        {data.map((item, key) => {
          return (
            <div className="asdfa" key={key}>
              {item == "|" ? (
                <p style={{ color: "blue" }}>{item}</p>
              ) : (
                <p>{item}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
