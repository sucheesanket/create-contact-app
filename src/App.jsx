import React, { useState } from 'react'

const App = () => {
  const [name, setName] = useState("")
  const [number, setNumber] = useState("")
  const [email, setEmail] = useState('')
  const [allusers, setAllusers] = useState([])
  const submitHandler=(e)=>{
    e.preventDefault();
    console.log("btnkimaakichuutt");
    setName('')
    setNumber("")
    setEmail('')
    setAllusers([...allusers,{name,number,email}])
    console.log(name,number,email);
    
    
  }
  return (
    <div className='h-screen bg-black text-white overflow-x-hidden no-scrollbar'>
      <div>
        <form
        onSubmit={(e)=>{
          submitHandler(e)

        }}
        className='p-5 text-center pt-10 text-2xl '>
          <input
          required
            value={name}
          onChange={(e)=>{
            setName(e.target.value)
          }}
          className='px-2 py-1 rounded mr-5 bg-gray-100 w-fit text-black border-white' placeholder='Enter your Name...' type="text" />
          <input
          required
          value={number}
          onChange={(e)=>{
            setNumber(e.target.value)
          }}
          className='px-2 py-1 rounded mr-5 bg-gray-100 w-fit text-black border-white' placeholder='Enter Mobile Number...' type="text" />
          
          <input
          required
          value={email}
          onChange={(e)=>{
            setEmail(e.target.value)
          }}
          className='px-2 py-1 rounded mr-5 bg-gray-100 w-fit text-black 'placeholder='Enter E-mail' type="email" name="" id="" />
          <button className='active:scale-95 cursor-pointer bg-teal-300 px-2 py-1 rounded text-black'>Submit</button>
        </form>
        {allusers.map(function(elem,idx){
          return <div key={idx} className='bg-white text-black text-xl font-semibold w-fit p-2 m-5 flex items-center gap-10 rounded-xl'>
            <img className='h-10 w-10 object-cover rounded-full' src="https://plus.unsplash.com/premium_photo-1732668021815-9129fdb798d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            <h1>Name : {elem.name}</h1>
            <h6>📞 : {elem.number}</h6>
            <p>💬 : {elem.email}</p>
          </div>

        })}
      </div>
    </div>
  )
}

export default App
