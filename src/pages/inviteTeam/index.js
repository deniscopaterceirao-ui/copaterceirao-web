import React, { useEffect, useState } from "react";
import { Background } from "../../components/background";
import { usePlayerService } from "../../services/usePlayerService";
import { useTeamService } from "../../services/useTeamService";
import AcceptInvite from "./acceptInvite";
import { useMutation, useQuery } from "react-query";
import LoginToAccepted from "./loginToAccepted";
import { useSearchParams } from "react-router-dom";
import { useSnackbar } from "notistack";
import { Loading } from "../../components/loading";
import Back from "./back";

const InviteTeam = () => {
    const { fetchTeam } = useTeamService();
    const { getPlayer, insertPlayerInTeam } = usePlayerService();
    const [searchParams, setSearchParams] = useSearchParams();
    const { enqueueSnackbar } = useSnackbar();
    const { isLoadingGet, data: team } = useQuery(
        ["team"],
        () => fetchTeam({ id: searchParams.get("id"), withoutErrorAlert: true }),

    )
    const { isLoadingUser, data: player } = useQuery(["player"], () => getPlayer({ withoutErrorAlert: true }))
    const { isLoading, isSuccess, mutate } = useMutation(() => insertPlayerInTeam({ teamId: searchParams.get("id"), playerId: player?.id }), {
    });

    return (
        <Background height="auto" minHeight="100vh">
            <div className="m-5 text-center">
                <h3 className="text-2xl mr-3 mb-5 font-bold text-center">
                    Parabéns!! você foi convidado para participar de um time!!
                </h3>
                {!sessionStorage.getItem("auth") || player?.user?.role != 'player' ?
                    <LoginToAccepted /> :
                    isLoading ? <Loading status={isLoading} /> :
                        isSuccess ? "Parabéns você entrou no time" :
                            player.teams.some(t => t.id == searchParams.get("id")) ?
                                <Back /> :
                                < AcceptInvite
                                    onChallengerAccepted={
                                        () => mutate()
                                    }
                                    name={player?.name}
                                    teamName={team?.name}
                                />
                }
            </div>
        </Background>
    );
};

export default InviteTeam;
