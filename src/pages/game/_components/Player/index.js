import React, { useState } from "react";
import { PlayerAction } from "../PlayerAction";
import { usePlayer } from "./usePlayer";

export const Player = ({ player, onAdd }) => {
  const [showPlayerActions, setShowPlayerActions] = useState(false);
  const { loginWithId } = usePlayer();
  return (
    <div className="flex items-center">
      {!showPlayerActions && (
        <button
          onClick={() => {
            loginWithId(player.userId);
          }}
          className="flex flex-col items-center direction-column mr-4"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="white"
            class="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
            />
          </svg>
        </button>
      )}
      <div className="w-full">
        <div
          className="flex items-center cursor-pointer justify-between"
          onClick={() => setShowPlayerActions(!showPlayerActions)}
        >
          {player.userName}
          {player.playerInMatchId && (
            <button className="ml-2 px-2 font-normal">
              {showPlayerActions ? "-" : "+"}
            </button>
          )}
          {!player.playerInMatchId && (
            <i className="ml-2">"(Não confirmado)"</i>
          )}
        </div>
        {player.playerInMatchId && showPlayerActions && (
          <PlayerAction player={player} onAdd={onAdd} />
        )}
      </div>
    </div>
  );
};
