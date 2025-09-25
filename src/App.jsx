import "./App.css";
import navImg from "./assets/logo.png";
import dollarImg from "./assets/dollar.png";
import bannerShadow from "./assets/bg-shadow.png";
import bannerImg from "./assets/banner-main.png";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import { Suspense, useState } from "react";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import { toast, ToastContainer } from "react-toastify";

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
};
const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);

  const [availableBalance, setAvailableBalance] = useState(6000000);

  const [playersInFo, setPlayersInFo] = useState([]);
  // console.log(playersInFo.length);

  const deletePlayer = (ply) => {
    // console.log("clicked player", ply);
    const remainingPlayer = playersInFo.filter(
      (player) => player.player_name !== ply.player_name
    );
    setPlayersInFo(remainingPlayer);
    const newAvailableBalance =
      availableBalance + parseInt(ply.price.split(",").join(""));
      setAvailableBalance(newAvailableBalance)
      toast('Delete Player')
    // console.log(newAvailableBalance);
  };

  return (
    <>
      <div className="w-11/12 mx-auto">
        <div className="navbar ">
          <div className="flex-1">
            <a className=" text-xl">
              <img className="w-16" src={navImg} alt="" />
            </a>
          </div>
          <div className="md:flex-none flex flex-wrap flex-col md:flex-row justify-center items-center">
            <ul className="menu menu-horizontal px-1 space-x-7">
              <li>
                <a>Home</a>
              </li>

              <li>
                <a>Fixture</a>
              </li>
              <li>
                <a>Teams</a>
              </li>
              <li>
                <a>Schedules</a>
              </li>
              <div className="flex items-center space-x-1">
                <span className="font-bold">{availableBalance} </span>
                <span className=" font-bold">Coin </span>
                <img src={dollarImg} alt="" />
              </div>
            </ul>
          </div>
        </div>

        {/* banner design */}

        <div
          className="text-center py-16 mx-auto rounded-2xl mb-6   mt-6 bg-black bg-cover bg-center"
          style={{ backgroundImage: `url(${bannerShadow})` }}
        >
          <div className=" space-y-4">
            <img className=" inline-block" src={bannerImg} alt="" />
            <h2 className=" text-[40px] font-bold text-white">
              Assemble Your Ultimate Dream 11 Cricket Team
            </h2>
            <p className="text-[#FFFFFFB2] font-medium text-2xl">
              Beyond Boundaries Beyond Limits
            </p>
            <button className=" py-[20px] px-3 border border-[#E7FE29] rounded-[16px] cursor-pointer">
              {" "}
              <span className="text-[#131313] font-bold   bg-[#E7FE29] px-5 py-[14px] rounded-[12px] ">
                Claim Free Credit
              </span>
            </button>
          </div>
        </div>

        {/* give me an array of objects as json for cricket players in bpl where each object will contain 

        player-image
        player-name
        player-country
        playing-role
        rating
        baring-style 
        bowling-style 
        price */}
      </div>

      <div className="flex items-center justify-between w-11/12 mx-auto mb-9">
        <h2 className="text-[#131313] text-[28px] font-bold">
          {toggle
            ? "Available Players"
            : `Selected Player (${playersInFo.length}/6)`}
        </h2>
        <div className="join  lg:join-horizontal">
          <button
            onClick={() => setToggle(true)}
            className={`btn join-item text-black font-bold px-8 py-3 ${
              toggle && "bg-[#E7FE29]"
            } rounded-l-2xl`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`btn join-item px-8 py-3  rounded-r-2xl ${
              toggle || "bg-[#E7FE29]"
            }`}
          >
            Selected ({playersInFo.length})
          </button>
        </div>
      </div>

      {toggle ? (
        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <AvailablePlayers
            playersInFo={playersInFo}
            setPlayersInFo={setPlayersInFo}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            playersPromise={playersPromise}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          deletePlayer={deletePlayer}
          setToggle={setToggle}
          playersInFo={playersInFo}
        ></SelectedPlayers>
      )}

      <ToastContainer/>
    </>
  );
}

export default App;
