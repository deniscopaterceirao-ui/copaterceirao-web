import { useNavigate } from "react-router-dom";

const LoginToAccepted = () => {
    const navigate = useNavigate();
    return (
        <div className="w-full text-center">
            <p>Para Aceitar o convite é preciso fazer login como Jogador</p>
            <button
                className="rounded-xl mt-10 text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3 m-auto"
                onClick={() => {
                    const current = window.location.pathname + window.location.search;
                    navigate(`/?redirect=${encodeURIComponent(current)}`);
                }}
            >
                Fazer Login
            </button>
        </div>
    )
}

export default LoginToAccepted;
