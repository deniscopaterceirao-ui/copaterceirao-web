const AcceptInvite = ({ name, onChallengerAccepted, teamName }) => {
    return (
        <div className="w-full text-center">
            <img src="trophy.jpg" className="w-32 m-auto" />
            <p className="text-center">
                O time <b>{teamName}</b> deseja que você faça parte dele
            </p>
            <p className="text-center">
                Eai, <b>{name}</b>, vai encarar o desafio junto com eles?
            </p>
            <div class="flex w-full mt-10 justify-center">
                <button
                    className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
                    onClick={onChallengerAccepted}
                >
                    Vamos lá!
                </button>
            </div>
        </div>
    )
}

export default AcceptInvite;
