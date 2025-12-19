import { Link } from "react-router-dom";

export function Admin() {
  return (
    <>
    <Link to={'/admin/film/creation'}>Film Creation</Link>
    <Link to={'/admin/director/creation'}>Director Creation</Link>
      <Link to={'/admin/genre/creation'}>Genre Creation</Link>
      <Link to={'/admin/actor/creation'}>Actor Creation</Link>
    </>
  )
}