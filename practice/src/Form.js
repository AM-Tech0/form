import React, { useState } from 'react'

const Form = () => {
    const [formData, setFormData] = useState({
        first: "",
        last: "",
        email: "",
        country: "",
        address: "",
        city: "",
        state: "",
        zip: "",
        comments: false,
        candidates: false,
        offer: false,
        radio: "",
    })
    function changeHandler(e) {
        const { name, type, check, value } = e.target
        if (name === "zip" && value.length > 6) {
            return
        }
        setFormData((prev) => {
            return {
                ...prev,
                [name]: type === "checked" ? check : value
            }
        })
    }
    function Submit(e) {
        e.preventDefault();
        console.log(formData);
    }
    return (
        <div className='w-full h-full' >
            <h1 className="text-center text-3xl font-bold my-2">Introduction Form</h1>
            <form className='gap-2 w-full flex flex-col items-center' onSubmit={Submit}>
                <div className='flex flex-col justify-start items-start w-[70%] gap-2'>
                    <label htmlFor='first' className='font-semibold'>First Name:</label>
                    <input id="first"
                        type="text"
                        placeholder='First Name'
                        value={formData.first}
                        onChange={changeHandler}
                        name="first"
                        className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"></input>
                </div>
                <div className='flex flex-col items-start justify-start gap-2 w-[70%]'>
                    <label htmlFor='last' className='font-semibold'>Last Name:</label>
                    <input
                        id="last"
                        value={formData.last}
                        name="last"
                        onChange={changeHandler}
                        type="text"
                        placeholder='Last name'
                        className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"></input>
                </div>
                <div className='flex flex-col items-start justify-start gap-2 w-[70%]'>
                    <label htmlFor='id'>Email address:</label>
                    <input
                        id='id'
                        type="email"
                        value={formData.email}
                        name="email"
                        placeholder='email'
                        className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
                        onChange={changeHandler}></input>
                </div>
                <div className='flex flex-col items-start justify-start gap-2 w-[70%]' >
                    <label htmlFor='count'>Country</label>
                    <select
                        className='flex flex-col items-start justify-start gap-2 w-full border-sky-500 focus:outline-sky-700 rounded p-1 shadow-md'
                        onChange={changeHandler}
                        value={formData.country}
                        name="country"
                        id='count'>
                        <option>Select</option>
                        <option value="India">India</option>
                        <option value="United States">United States
                        </option>
                        <option value="Canada">Canada</option>
                        <option value="Mexico"> Mexico
                        </option>
                    </select>
                </div>
                <div className='flex flex-col items-start justify-start gap-2 w-[70%]'>
                    <label htmlFor='address' className='font-semibold'>Street Address:</label>
                    <input
                        id="address"
                        className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
                        type="text"
                        placeholder='local address'
                        onChange={changeHandler}
                        value={formData.address}
                        name="address"></input>
                </div>
                <div className='flex flex-col items-start justify-start gap-2 w-[70%]'>
                    <label htmlFor='city' className='font-semibold'>City :</label>
                    <input
                        id="city"
                        type="text"
                        placeholder='city'
                        className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
                        onChange={changeHandler}
                        value={formData.city}
                        name="city"></input>
                </div>
                <div className='flex flex-col items-start justify-start gap-2 w-[70%]'>
                    <label htmlFor='state'
                        className='font-semibold'>State/ Province:</label>
                    <input id='state'
                        type="text"
                        placeholder='state'
                        className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
                        onChange={changeHandler}
                        value={formData.state}
                        name="state"></input>
                </div>
                <div className='flex flex-col items-start justify-start gap-2 w-[70%]'>
                    <label htmlfor='zip'
                        className='font-semibold'>Zip / Postal Code:</label>
                    <input
                        id="zip"
                        type="number"
                        placeholder='Pin Code'
                        className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
                        onChange={changeHandler}
                        value={formData.zip}
                        name='zip'></input>
                </div>
                <fieldset className="flex flex-col justify-start items-start w-[70%] bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-300">
                    <div>
                        <legend className='font-bold'>By Email</legend>
                    </div>
                    
                    <div className="flex gap-3 justify-start p-3 place-items-baseline hover:bg-blue-100 transition duration-300 border border-transparent hover:border-blue-300 rounded-md ">
                        <input
                            id="comments"
                            type="checkbox"
                            onChange={changeHandler}
                            name="comments"
                            checked={formData.comments}
                            className="w-4 h-4 cursor-pointer"></input>
                        <div className='flex flex-col'>
                            <label htmlFor='comments'
                                className="font-semibold cursor-pointer">Comments</label>
                            <label htmlFor='comments' className="text-slate-500 cursor-pointer">Get notified when someones post on comment on a posting.</label>
                        </div>
                    </div>
                    <div className="flex gap-3 justify-start p-3 place-items-baseline hover:bg-blue-100 transition duration-300 border border-transparent hover:border-blue-300 rounded-md ">
                        <input type="checkbox"
                            id="candidate"
                            onChange={changeHandler}
                            name="candidates"
                            checked={formData.candidates} className="w-4 h-4 cursor-pointer"></input>
                        <div className='flex flex-col'>
                            <label htmlFor='candidate' className="font-semibold cursor-pointer">Candidate</label>
                            <label htmlFor='candidate' className="text-slate-500 cursor-pointer">GEt notified when a candidate apply for a job.</label>
                        </div>
                    </div>
                    <div className="flex gap-3 justify-start p-3 place-items-baseline hover:bg-blue-100 transition duration-300 border border-transparent hover:border-blue-300 rounded-md ">
                        <input
                            type="checkbox"
                            id="offer"
                            onChange={changeHandler}
                            name="offer"
                            checked={formData.offer} className="w-4 h-4 cursor-pointer"></input>
                        <div className='flex flex-col'>
                            <label htmlFor='offer' className="font-semibold cursor-pointer">Offers</label>
                            <label htmlFor='offer' className="text-slate-500 cursor-pointer">GEt Notified when a candidates accepts or rejects a offer.</label>
                        </div>
                    </div>
                </fieldset>
                <fieldset className="flex flex-col justify-start items-start w-[70%] gap-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-lg border border-blue-200">
                    <div>
                        <legend
                        className="font-bold text-lg text-gray-800">Push Notifications</legend>
                    <p className="text-slate-600 text-sm mt-1">These are delivered via SMS</p>
                    </div>
                    
                    <div className="w-full space-y-3">
                        <div className="flex gap-3 items-center p-3 rounded-md hover:bg-blue-100 transition duration-200 cursor-pointer border border-transparent hover:border-blue-300" >
                            <input
                                id='noti1'
                                type="radio"
                                checked={formData.radio === "Everthing"}
                                value="Everthing"
                                name="radio"
                                onChange={changeHandler}
                                className="w-5 h-5 text-blue-600 cursor-pointer"></input>
                            <label htmlFor='noti1'
                            className="font-semibold text-gray-700 cursor-pointer">Everthing</label>
                        </div>
                        <div className="flex gap-3 items-center p-3 rounded-md hover:bg-blue-100 transition duration-200 cursor-pointer border border-transparent hover:border-blue-300">
                            <input
                                id='noti2'
                                type="radio"
                                checked={formData.radio === "Email"}
                                value="Email"
                                name="radio"
                                onChange={changeHandler}
                                className="w-5 h-5 text-blue-600 cursor-pointer"></input>
                            <label htmlFor='noti2'
                            className="font-semibold text-gray-700 cursor-pointer">Same as email</label>
                        </div>
                        <div className="flex gap-3 items-center p-3 rounded-md hover:bg-blue-100 transition duration-200 cursor-pointer border border-transparent hover:border-blue-300">
                            <input
                                id="noti3"
                                type="radio"
                                checked={formData.radio === "No Push"}
                                value="No Push"
                                name="radio"
                                onChange={changeHandler}
                                className="w-5 h-5 text-blue-600 cursor-pointer"></input>
                            <label htmlFor='noti3'
                            className="font-semibold text-gray-700 cursor-pointer">No push notifications</label>
                        </div>
                    </div>

                </fieldset>
                <button
                    className=" bg-blue-600 text-white px-4 py-2 rounded-lg scale-90 hover:scale-110 transition duration-300">Submit</button>
            </form>
        </div>
    )
}

export default Form
