import { useState } from "react";

export default function Player({ initialName, playerSymbol, isActive }) {
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);

    function handleEditClick() {
        setIsEditing((editing) => !editing);
    }

    function handleChange(event) {
        setPlayerName(event.target.value);
    }

    return (
        <li className={isActive ? "active" : ""}>
            <span className="player">
                {isEditing ? (
                    <input
                        type="text"
                        required
                        value={playerName}
                        onChange={handleChange}
                    />
                ) : (
                    <span className="player-name">{playerName}</span>
                )}
                <span className="player-symbol">{playerSymbol}</span>
            </span>
            <button onClick={handleEditClick}>
                {!isEditing ? "Edit" : "Save"}
            </button>
        </li>
    );
}
