import '../App.css'
import useTicTacToe from '../hooks/use-tic-tac-toe';

function TicTacToe() {
  const {board,handleClick,getStatusMessage,resetGame} = useTicTacToe()

  return (
    <>
      <h1>Tic Tac Toe Game :: </h1>
      <div className='board'>
      {
        board.map((b,index)=>{
          return(
            <button className="cell" key={index} onClick={()=>handleClick(index)} disabled={b!==null}>{b}</button>
          )
        })
      }
      </div>
      <div className='section-div'>
        <div className='display'>
          {getStatusMessage()}
        </div>
        <button className='reset-button' onClick={resetGame}>Reset</button>
      </div>
    </>
  )
}

export default TicTacToe;
