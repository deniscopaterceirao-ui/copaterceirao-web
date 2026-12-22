export function Header({ addButton, loading, title, back }) {
  return (
    <>
      <div className="flex w-full items-center px-4">
        {back && (
          <button
            class="w-12 font-bold px-4 rounded inline-flex items-center mr-4"
            onClick={() => window.history.back()}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
          </button>
        )}
        {title}
        {loading}
        {addButton}
      </div>
      <hr className="mb-4" />
    </>
  );
}
