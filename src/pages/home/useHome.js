import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { validateUserHasLogged } from "../../utils"

export default function useHome() {
  const navigate = useNavigate()
  const [numberPage, setnumberPage] = useState(0)
  useEffect(() => {
    validateUserHasLogged(navigate)
  }, [])
  return { numberPage, setnumberPage }
}