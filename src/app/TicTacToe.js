"use client";

import { useState } from "react";

export const TicTacToe = () => {
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState(null);

  const handleClick = (index) => () => {
    const newBoard = [...board];
    if (newBoard[index] !== "") return;

    newBoard[index] = turn;
    setBoard(newBoard);
    setTurn(turn === "X" ? "0" : "X");

    checkWinner();
  };

  const checkWinner = () => {
    if (((board[0] === board[1]) === board[0]) !== "") {
      setWinner(board[0]);
    } else if (board[2] === board[3] && board[2] !== "") {
      setWinner(board[2]);
    }
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-gray-200">
      <div className="p-6 rounded-md shadow-sm bg-white border">
        <div className="grid grid-cols-3 border border-black">
          {board.map((item, index) => (
            <div
              key={index}
              className="w-20 h-20 border flex justify-center items-center text-xl font-bold hover:bg-gray-200 transition-all border-black"
              onClick={handleClick(index)}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
