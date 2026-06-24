"use client";

import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);
    const [inputValue, setInputValue] = useState("");

    const decrease = () => setCount((prev) => prev - step);
    const increase = () => setCount((prev) => prev + step);
    const reset = () => setCount(0);

    const handleSetCount = () => {
        const newValue = Number(inputValue);
        if (!Number.isNaN(newValue)) setCount(newValue);
        setInputValue("");
    };

    const colorClass =
        count > 0 ? "text-green-600" : count < 0 ? "text-red-600" : "text-black";

    return (
        <div className="flex flex-col items-center gap-6 p-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={decrease}
                    className="bg-black text-white w-10 h-10 rounded text-xl"
                >
                    −
                </button>

                <span className={`text-3xl font-bold w-20 text-center ${colorClass}`}>
                    {count}
                </span>

                <button
                    onClick={increase}
                    className="bg-black text-white w-10 h-10 rounded text-xl"
                >
                    +
                </button>
            </div>

            <button
                onClick={reset}
                className="bg-gray-400 text-white px-4 py-1 rounded text-sm"
            >
                Reset
            </button>

            <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">Step:</label>
                {[1, 5, 10].map((s) => (
                    <button
                        key={s}
                        onClick={() => setStep(s)}
                        className={`px-3 py-1 rounded text-sm ${step === s ? "bg-black text-white" : "bg-gray-200 text-black"
                            }`}
                    >
                        {s}
                    </button>
                ))}
            </div>

            <div className="flex items-center gap-2">
                <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Set count"
                    className="border p-2 rounded text-center w-32"
                />
                <button
                    onClick={handleSetCount}
                    className="bg-gray-700 text-white px-4 py-2 rounded"
                >
                    Set
                </button>
            </div>
        </div>
    );
};

export default Counter;