import React, { useState } from 'react'

const Form = () => {
  const [formData,setFormData]=useState({
    first:"",
    last:"",
    email:"",
    comments:"",
    check: false,
    radio:"",
    car:""
  })
  
  function changeHandler(e){
    const {name,check,type,value}=e.target 
    setFormData((prev)=>{
        return{
            ...prev,
            [name]:type==='checkbox'?check:value
        }
    });
  }
  function Submit(e){
    e.preventDefault();
    // send
    console.log(formData); 
  }
    return (
        <div>
            <form onSubmit={Submit}>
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
                 <fieldset>
                    <legend>Mode:</legend>
                    <input id='button' type='radio' onChange={changeHandler} name='radio' checked={formData.radio==='Online'} value="Online"></input>
                    <label htmlFor='button'>Radio Button</label>
                    <input id='btn' type='radio' onChange={changeHandler} name='radio' checked={formData.radio==='Offline'} value="Offline"></input>
                    <label htmlFor='btn'>Button</label>
                </fieldset>
                <div>
                    <select
                    onChange={changeHandler} name="car" value={formData.car}>
                        <option>Select</option>
                        <option value="Scorpio">Scorpio</option>
                        <option value="BMW">BMW M5</option>
                        <option value="Ferrari">Ferrari</option>
                        <option value="Porche">Porche</option>
                    </select>
                </div>
                {/* <input type="submit" value='submit'></input> */}
                <button>Submit</button>
            </form>
        </div>
    )
}

export default Form
