import React, { useState } from 'react'

const Form = () => {
  const [formData,setFormData]=useState({
    first:"",
    last:"",
    email:"",
    comments:"",
    check: false,
    radio:false,
  })
//   console.log(formData); 
  function changeHandler(e){
    const {name,check,type,value}=e.target 
    setFormData((prev)=>{
        return{
            ...prev,
            [name]:type==='checkbox'?check:value
        }
    });
  }
    return (
        <div>
            <form>
                <div>
                    <label>First Name : </label>
                    <input type='text'placeholder="Write first name" name="first" value={formData.first} onChange={changeHandler}></input>
                </div>
                <div>
                    <label>Last Name : </label>
                    <input type="text"  name="last" placeholder='Write your last name'value={formData.last} onChange={changeHandler}></input>
                </div>
                <div>
                    <label>Email</label>
                    <input type="email" placeholder="Write your email" onChange={changeHandler} value={formData.email} name="email"></input>
                </div>
                <div>
                    <textarea type="text" placeholder='Write Comments' onChange={changeHandler} name="comments" value={formData.comments}></textarea>
                </div>
                <div>
                    <input id='visible' type='checkbox' onChange={changeHandler} name='check' checked={formData.check}></input>
                    <label htmlFor='visible'>Clicked</label>
                </div>
                 <div>
                    <input id='button' type='radio' onChange={changeHandler} name='radio' checked={formData.radio}></input>
                    <label htmlFor='button'>Radio Button</label>
                </div>
            </form>
        </div>
    )
}

export default Form
