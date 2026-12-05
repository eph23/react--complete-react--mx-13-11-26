import Player from "./Components/Player";

function App() {
    return (
        <main>
            <div id="game-container">
                <ol id="players">
                    <Player playerName="Player 1" playerSymbol="X" />
                    <Player playerName="Player 2" playerSymbol="O" />
                </ol>
                GAME BOARD
            </div>
        </main>
    );
}

export default App;
