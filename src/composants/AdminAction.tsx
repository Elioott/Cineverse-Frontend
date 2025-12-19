import { useAppSelector } from "../store/Hooks.ts";
import { authSelector } from "../store/authReducer.ts";
import styled from "styled-components";

type AdminActionProps = {
  name: string
  handleAction: () => void
}

const ButtonStyle = styled.button`
background-color: #ff4d4f;
color: white;
border: none;
padding: 10px 20px;
`

export function AdminAction({handleAction, name}: AdminActionProps) {
  const isAdmin = useAppSelector(authSelector.isAdmin);

  if (!isAdmin) {
    return null;
  }

  return (
    <ButtonStyle onClick={handleAction}>
      {name}
    </ButtonStyle>
  )
}