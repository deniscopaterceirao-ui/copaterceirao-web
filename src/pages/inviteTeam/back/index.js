const Back = () => {
    return (
        <div className="w-full text-center">
            <p>Você já está nesse time</p>
            <div class="flex w-full mt-10 justify-center">
                <button
                    className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
                    onClick={() => window.history.back()}
                >
                    Voltar
                </button>
            </div>
        </div>
    )
}

export default Back;
