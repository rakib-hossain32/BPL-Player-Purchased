import React, { useState } from "react";
import userImg from "../../assets/user1.svg";
import reportImg from "../../assets/report1.svg";
import { toast } from "react-toastify";

const PlayerCart = ({
  player,
  setAvailableBalance,
  availableBalance,
  setPlayersInFo,
  playersInFo,
}) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleSelectedCart = (playerData) => {
    const balance = parseInt(playerData.price.split(",").join(""));
    if (availableBalance < balance) {
      toast("Your Are Fokirrrr");
      return;
    }
    if (playersInFo.length === 6) {
      toast("Already 6 Player Selected");
      return;
    }
    // console.log(balance);
    setAvailableBalance(availableBalance - balance);
    setIsSelected(true);

    // const savedPlayer = []

    // const newPlayer = [...playersInFo,playerData]
    // setPlayersInFo(playerData);
    // savedPlayer.push(playerData)
    // console.log(savedPlayer.length);
    setPlayersInFo([...playersInFo, playerData]);
    toast("Player Purchased");
  };

  return (
    <div className="p-6 border border-[#1313131A] rounded-2xl">
      <div className="card    ">
        <figure>
          <img
            className=" rounded-2xl  w-full"
            src={player.player_image}
            alt="Shoes"
          />
        </figure>
        <div className="">
          <div className="flex items-center my-5">
            <img src={userImg} alt="" className="mr-2" />
            <h2 className="card-title text-2xl font-semibold text-[#131313] ">
              {player.player_name}
            </h2>
          </div>
          <div className=" flex items-center justify-between ">
            <div className=" flex items-center gap-3 text-[#131313] opacity-[0.5]">
              <img src={reportImg} alt="" className="" />
              <p className="">{player.player_country}</p>
            </div>
            <button className=" text-[#131313] bg-[#1313130D] py-2 px-4 rounded-[8px] ">
              {player.playing_role}
            </button>
          </div>
          <hr className="text-[#1313131A] my-4" />
          <div className=" space-y-5">
            <div className=" flex gap-5 items-center">
              <h2 className="font-bold">Rating</h2>
              <span>{player.rating}</span>
            </div>
            <div className=" flex items-center justify-between">
              <h3 className="font-semibold">{player.batting_style}</h3>
              <h4 className="text-[#131313B2]">{player.bowling_style}</h4>
            </div>
          </div>
          <div className="card-actions items-center justify-between mt-5">
            <p className=" font-bold">
              Price: $ <span>{player.price}</span>
            </p>
            <button
              disabled={isSelected}
              onClick={() => handleSelectedCart(player)}
              className="btn btn-primary rounded-xl"
            >
              {isSelected ? "Selected" : "Choose Player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCart;
