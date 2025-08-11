import { useState } from "react"

const initialboard = ()=>(Array(9).fill(null))

const useTicTacToe = ()=>{
    const [board,setBoard] = useState(initialboard)
    const [turn,setTurn] = useState(true)   // True means X's turn and false means Y's turn
    const WINNING_PATTERNS = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6],
    ]


    const calculateWinner=(currentBoard)=>{
        for(let i = 0 ; i < WINNING_PATTERNS.length ; i++)
        {
            const [a,b,c] = WINNING_PATTERNS[i];
            if(currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c])
            {
                return currentBoard[a]
            }
        }

        return null;
    }

    const handleClick = (index)=>{
        const winner = calculateWinner(board);

        if(winner || board[index])
        {
            return 
        }
        const newBoard = [...board]
        newBoard[index] = turn?'X' : 'O'

        setBoard(newBoard)
        setTurn(!turn)

    }

    const getStatusMessage = ()=>{
        const winner = calculateWinner(board)
        if(winner)
        {
            return `player ${winner} wins`
        }
        else if(!board.includes(null))
        {
            return 'match draws'
        }

        return `player :: ${turn?"X":"O"}`
    }

    const resetGame = () => {
         setBoard(initialboard)
         setTurn(true)
    }

    return {board,handleClick,calculateWinner,getStatusMessage,resetGame}
}

export default useTicTacToe;