import { RouterProvider } from "react-router-dom";
import { router } from "./router.tsx";
import { useEffect } from "react";
import { useAppDispatch } from "./store/Hooks.ts";
import { getAuthUser } from "./store/authReducer.ts";

export function App() {

  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(getAuthUser())
  }, [dispatch])

  return (
    <RouterProvider router={router}/>
  )
}