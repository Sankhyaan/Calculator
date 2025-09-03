import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [input, setInput] = useState('');
  const [animateResult, setAnimateResult] = useState(false);

  function appendValue(value) {
    setInput(prev => (prev === 'Error' ? value : prev + value));
  }

  function clearInput() {
    setInput('');
  }

  function calculate() {
    try {
      
      const result = eval(input);
      setAnimateResult(true);
      setTimeout(() => {
        setInput(result.toString());
        setAnimateResult(false);
      }, 10);
    } catch {
      setInput('Error');
    }
  }

  const buttons = [
    { val: '7', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '8', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '9', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '/', color: 'bg-pink-500', hover: 'hover:bg-pink-600', text: 'text-white' },
    { val: '4', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '5', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '6', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '*', color: 'bg-pink-500', hover: 'hover:bg-pink-600', text: 'text-white' },
    { val: '1', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '2', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '3', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '-', color: 'bg-pink-500', hover: 'hover:bg-pink-600', text: 'text-white' },
    { val: '0', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: '.', color: 'bg-cyan-400', hover: 'hover:bg-cyan-500', text: 'text-white' },
    { val: 'C', color: 'bg-red-600', hover: 'hover:bg-red-700', text: 'text-white' },
    { val: '+', color: 'bg-pink-500', hover: 'hover:bg-pink-600', text: 'text-white' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white bg-opacity-90 rounded-3xl shadow-2xl w-80 h-[32rem] flex flex-col items-center p-6">
        <h2 className="text-3xl font-extrabold text-black mb-6 tracking-widest drop-shadow-lg">
          CALCULATOR
        </h2>
        <input
          type="text"
          className={`w-full text-right px-4 py-3 rounded-xl font-mono text-3xl bg-black bg-opacity-90 outline-none select-none mb-6 text-indigo-50 font-semibold shadow-md ${
            animateResult ? 'animate-fade-in' : ''
          }`}
          value={input}
          readOnly
          placeholder="0"
        />
        <div className="grid grid-cols-4 gap-4 w-full mb-4">
          {buttons.map(({ val, color, hover, text }) =>
            val === 'C' ? (
              <button
                key={val}
                onClick={clearInput}
                className={`${color} ${hover} ${text} active:scale-95 transition transform duration-150 rounded-xl font-bold py-3 shadow-md`}
              >
                {val}
              </button>
            ) : (
              <button
                key={val}
                onClick={() => appendValue(val)}
                className={`${color} ${hover} ${text} active:scale-95 transition transform duration-150 rounded-xl font-bold py-3 shadow-md`}
              >
                {val}
              </button>
            )
          )}
        </div>
        <button
          onClick={calculate}
          className="w-full bg-green-600 hover:bg-green-700 active:scale-95 transition transform duration-150 rounded-xl font-bold py-3 shadow-lg text-white text-lg"
        >
          =
        </button>
      </div>

    </div>
  );
}

export default Calculator;
