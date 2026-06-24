"use client";

import { useState } from "react";

const Calculator = () => {
    const [display, setDisplay] = useState("0");
    const [previousValue, setPreviousValue] = useState<number | null>(null);
    const [operator, setOperator] = useState<string | null>(null);

    const handleNumber = (num: string) => {
        setDisplay((prev) => (prev === "0" ? num : prev + num));
    };

    const handleDecimal = () => {
        if (!display.includes(".")) {
            setDisplay((prev) => prev + ".");
        }
    };

    const handleOperator = (op: string) => {
        setPreviousValue(Number(display));
        setOperator(op);
        setDisplay("0");
    };

    const calculate = (a: number, b: number, op: string): number => {
        if (op === "+") return a + b;
        if (op === "-") return a - b;
        if (op === "×") return a * b;
        if (op === "÷") return b === 0 ? NaN : a / b;
        return b;
    };

    const handleEquals = () => {
        if (previousValue === null || operator === null) return;
        const current = Number(display);
        const result = calculate(previousValue, current, operator);
        setDisplay(Number.isNaN(result) ? "Error" : String(result));
        setPreviousValue(null);
        setOperator(null);
    };

    const handleClear = () => {
        setDisplay("0");
        setPreviousValue(null);
        setOperator(null);
    };

    const handlePlusMinus = () => {
        setDisplay((prev) =>
            prev.startsWith("-") ? prev.slice(1) : prev === "0" ? prev : "-" + prev
        );
    };

    const handlePercent = () => {
        setDisplay((prev) => String(Number(prev) / 100));
    };

    const handleSquareRoot = () => {
        const value = Number(display);
        setDisplay(value < 0 ? "Error" : String(Math.sqrt(value)));
    };

    const handleSquare = () => {
        const value = Number(display);
        setDisplay(String(value * value));
    };

    const buttonRows = [
        ["C", "±", "%", "÷"],
        ["√", "x²", "(", "×"],
        ["7", "8", "9", "-"],
        ["4", "5", "6", "+"],
        ["1", "2", "3", "="],
        ["0", ".", "", ""],
    ];

    const handlePress = (btn: string) => {
        if (btn === "") return;
        if (btn === "C") return handleClear();
        if (btn === "=") return handleEquals();
        if (btn === "±") return handlePlusMinus();
        if (btn === "%") return handlePercent();
        if (btn === "√") return handleSquareRoot();
        if (btn === "x²") return handleSquare();
        if (btn === ".") return handleDecimal();
        if (["+", "-", "×", "÷"].includes(btn)) return handleOperator(btn);
        if (btn === "(") return;
        return handleNumber(btn);
    };

    const getButtonStyle = (btn: string) => {
        if (btn === "=") return "bg-orange-500 text-white";
        if (["+", "-", "×", "÷"].includes(btn)) return "bg-orange-400 text-white";
        if (["C", "±", "%", "√", "x²", "("].includes(btn))
            return "bg-gray-400 text-white";
        if (btn === "") return "invisible";
        return "bg-gray-700 text-white";
    };

    return (
        <div className="flex flex-col items-center p-8">
            <div className="w-72 rounded-2xl shadow-lg overflow-hidden bg-gray-900">
                <input
                    type="text"
                    value={display}
                    readOnly
                    className="w-full text-right text-3xl p-6 bg-gray-900 text-white outline-none"
                />
                <div className="grid grid-cols-4 gap-2 p-3">
                    {buttonRows.flat().map((btn, idx) => (
                        <button
                            key={`${btn}-${idx}`}
                            onClick={() => handlePress(btn)}
                            className={`p-4 rounded-xl text-lg font-medium ${getButtonStyle(
                                btn
                            )}`}
                        >
                            {btn}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Calculator;