import PlayerCard from "./PlayerCard";
import {players} from "../player";


const PlayerList = () => {
  return (
    <div className="d-flex flex-wrap justify-content-center gap-3 align-items-center" >
        {
        players.map((player) => (
            <PlayerCard player={player} key={player.id} />
        ))}  
    </div>
  )
}

export default PlayerList