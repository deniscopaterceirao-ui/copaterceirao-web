import { useEffect, useId, useState } from "react";

export default function Pic({ round, reference, type, currentPic, fileName, width = "68px", height = "68px", showClean = true, handlerClear = () => { } }) {
  const [previewUrl, setPreviewUrl] = useState(null);
  const id = `pic${useId()}`
  useEffect(() => {
    !previewUrl && setPreviewUrl(currentPic)
  }, [currentPic])

  useEffect(() => {
    if (reference?.current?.files[0]) {
      Object.defineProperty(reference?.current?.files[0], 'customName', {
        writable: true,
        value: fileName
      });
    }
  }, [fileName, previewUrl])

  return (
    <>
      <div
        className={`flex flex-col items-center justify-center m-auto`}
        style={{ width: "fit-content" }}
      >
        {previewUrl ? (
          <img
            className={round}
            src={previewUrl}
            style={{
              height,
              width,
              objectFit: "cover",
            }}
          />
        ) : (
          <label for={id} className={`my-2 p-2 `}>
            <div
              className="flex flex-col items-center justify-center text-center"
              style={{ width: "100px", height: "100px" }}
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
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              <small>Adicionar foto {type}</small>
            </div>
          </label>
        )}
        <div className="cursor-pointer flex justify-center w-full">
          {(previewUrl && showClean) && <svg onClick={() => {
            handlerClear(reference?.current?.files[0]?.customName || fileName)
            reference.current.value = null
            setPreviewUrl(null)
          }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="cursor-pointer w-6 h-6 my-auto">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>}
        </div>
      </div>
      <input
        type="file"
        id={id}
        data-name={fileName}
        className="hidden"
        ref={reference}
        onChange={(e) => {
          setPreviewUrl(URL.createObjectURL(e.target.files[0]));
        }}
        accept="image/png, image/gif, image/jpeg"
      />


    </>
  );
}
