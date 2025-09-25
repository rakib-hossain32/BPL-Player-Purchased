import React from "react";
import DeleteIcon from "../../assets/Frame.svg";

const SelectedPlayers = ({ playersInFo, setToggle, deletePlayer }) => {
  return (
    <div className="w-11/12 mx-auto">
      {playersInFo.map((player) => (
        <div className="p-6 border border-[#1313131A] rounded-2xl mt-5 mb-5">
          <div className="flex items-center justify-between ">
            <div className="flex items-center gap-5">
              <img
                src={player.player_image}
                alt=""
                className="h-20 w-20 object-cover  rounded-2xl"
              />
              <div className=" space-y-4">
                <h1 className=" text-2xl font-semibold text-[#131313]">
                  {player.player_name}
                </h1>
                <p className=" text-[#13131399]">{player.playing_role}</p>
              </div>
            </div>
            <div onClick={()=>deletePlayer(player)} className="">
              <img src={DeleteIcon} alt="" className="" />
            </div>
          </div>
        </div>
      ))}
      {/* <div className="flex items-center ">
        <img className="inline-flex" src={DeleteIcon} alt="" />
          <div className="">
            <h1 className="">Darrell Steward</h1>
            <p className="">Left-Hand-Bat</p>
          </div>
          <div className="">
            <img src={DeleteIcon} alt="" />
          </div>
        </div> */}
      {/* {
                playersInFo.map(player => 
                    <div>hi</div>
                )
            } */}
      <button
        onClick={() => setToggle(true)}
        className=" py-[20px] px-3 border border-[#131313] rounded-[16px] cursor-pointer"
      >
        {" "}
        <span className="text-[#131313] font-bold   bg-[#E7FE29] px-5 py-[14px] rounded-[12px] ">
          Add More Player
        </span>
      </button>
    </div>
  );
};

export default SelectedPlayers;
