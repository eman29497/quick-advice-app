'use client';
import { useState,useEffect } from "react";
export default function AdviceApp(){
  const [advice,setAdvice] = useState('');
  const [loading,setLoading] = useState(false);
   async function fetchAdvice() {
    setLoading(true);
    const res = await fetch ('https://api.adviceslip.com/advice');
    const data =  await res.json();
    setAdvice(data.slip.advice);
    setLoading(false);
  };
  useEffect(() => {
    fetchAdvice();
  },[]);
  return(
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
    <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
      <h1 className="text-xl font-bold mb-4 text-blue-600">Advice Generator</h1>
      <p className="text-gray-700 italic text-lg mb-6">{loading ? 'Loading':'advice'}{advice}</p>
      <button 
      onClick={fetchAdvice}
      className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition">Get New Advice</button>
    </div>
  </div>
  )
}
