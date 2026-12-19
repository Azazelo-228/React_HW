import { useState } from "react";

export default function App() {
  const sports = [
    { id: "football", emoji: "⚽", name: "Football" },
    { id: "basketball", emoji: "🏀", name: "Basketball" },
    { id: "tennis", emoji: "🎾", name: "Tennis" },
  ];

  const [teams, setTeams] = useState({
    football: [],
    basketball: [],
    tennis: [],
  });

  const [selectedSport, setSelectedSport] = useState(null);
  const [playerName, setPlayerName] = useState("");

  function addMember() {
    if (selectedSport === "football" && playerName.length > 3) {
      setTeams((Team) => ({
        ...Team,
        football: [...Team[selectedSport], playerName],
      }));
    } else if (selectedSport === "basketball" && playerName.length > 3) {
      setTeams((Team) => ({
        ...Team,
        basketball: [...Team[selectedSport], playerName],
      }));
    } else if (selectedSport === "tennis" && playerName.length > 3) {
      setTeams((Team) => ({
        ...Team,
        tennis: [...Team[selectedSport], playerName],
      }));
    }
    setPlayerName("");
  }

  return (
    <div className="container">
      <h1 className="title">SPORT</h1>
      <select
        name="sports"
        className="select"
        defaultValue=""
        onChange={(e) => {
          setSelectedSport(e.target.value);
        }}
      >
        <option value="" disabled>
          Выберите вид спорта
        </option>
        {sports.map((sport) => (
          <option key={sport.id} value={sport.id}>
            {sport.emoji} {sport.name}
          </option>
        ))}
      </select>

      <div className="add">
        <input
          type="text"
          value={playerName}
          placeholder="Введите имя игрока"
          onChange={(e) => setPlayerName(e.target.value)}
        />
        <button onClick={addMember}>Добавить в команду</button>
      </div>

      <div className="teams">
        {sports.map((sport) => (
          <div className={sport.id} key={sport.id}>
            <h2 className={`${sport.id}__title`}>
              {sport.emoji} {sport.id.toUpperCase()}
            </h2>

            <ul className={`${sport.id}__list`}>
              {teams[sport.id].length > 0 ? (
                teams[sport.id].map((player, index) => (
                  <li key={`${player}-${index}`}>{player}</li>
                ))
              ) : (
                <li>Нет игроков в команде</li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div >
  );
}
