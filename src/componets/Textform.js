import { useState } from 'react'
import React from 'react'
import Propstypes from 'prop-types'


export default function Textform(props) {
  const [text,setText] = useState('');
  const onclick =() => {
    //console.log("uppercase was clicked")
    let newText = text.toUpperCase();
    setText(newText)
  }
  const onclick1 =() => {
    //console.log("uppercase was clicked")
    let newText = text.toLowerCase();
    setText(newText)
  }
  const onclick2 =() => {
    let c = [];
    let x = text.split(" ")
    for (let i = 0; i < x.length; i++) {
      let text = x[i];
      c.push(text.charAt(0).toUpperCase() + text.slice(1));
    }
    let newText = c.join(" ")
    setText(newText)
  }


  // const onclick2 =() => {
  //   //console.log("uppercase was clicked")
  //   let x = text.split(" ")
  //   let c = x.map((text) => text.charAt(0).toUpperCase() + text.slice(1))
  //   let newText = c.join(" ")
  //   setText(newText)
  // }


  const handleOnChange =(event) => {
    //console.log("uppercase was changed")
    setText(event.target.value)
  }
  
  return (
    <>
  <div className="mb-3 my-4">
    <label className="label">{props.heading}</label>
    <div className="my-2">
      <textarea className="form-control" rows={8} value={text} onChange={handleOnChange} style = {{backgroundColor : props.mode === 'dark' ? 'grey' : 'white'}}></textarea>
    </div>
  </div>
  <button type="submit" className="btn btn-primary my-3 mx-2" onClick={onclick}>ConvertToUpperCase</button>
  <button type="submit" className="btn btn-primary mx-2" onClick={onclick1}>ConvertToLowerCase</button>
  <button type="submit" className="btn btn-primary mx-2" onClick={onclick2}>1st letter capital</button>
  <div className="my-4">
    <h1>{props.heading}</h1>
  </div>

  <div className="container">
    <p>{text.split(" ").length} words, {text.length} characters</p>
  </div>
    </>
  )
}

Textform.propstypes = {
    heading : Propstypes.string.isRequired
}