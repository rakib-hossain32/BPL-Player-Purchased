import React, { use } from "react";
import PlayerCart from "../PlayerCart/PlayerCart";

const AvailablePlayers = ({
  playersPromise,
  setAvailableBalance,
  availableBalance,
  setPlayersInFo,
  playersInFo,
}) => {
  const players = use(playersPromise);
  // console.log(players);
  return (
    <div className="w-11/12 mx-auto grid lg:grid-cols-3 md:grid-cols-2 gap-5">
      {players.map((player) => (
        <PlayerCart
          key={player.id}
          playersInFo={playersInFo}
          setPlayersInFo={setPlayersInFo}
          availableBalance={availableBalance}
          setAvailableBalance={setAvailableBalance}
          player={player}
        ></PlayerCart>
      ))}
    </div>
  );
};

export default AvailablePlayers;
