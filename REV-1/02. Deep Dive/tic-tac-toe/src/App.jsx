import GameBoard from "./Components/GameBoard";
import Player from "./Components/Player";

function App() {
    return (
        <main>
            <div id="game-container">
                <ol id="players">
                    <Player initialName="Player 1" playerSymbol="X" />
                    <Player initialName="Player 2" playerSymbol="O" />
                </ol>
                <GameBoard />
            </div>
        </main>
    );
}

export default App;
