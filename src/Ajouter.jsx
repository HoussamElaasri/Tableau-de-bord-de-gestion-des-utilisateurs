import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import Button from "react-bootstrap/Button"
import Form from "react-bootstrap/Form"
import { ajouter } from "./usersSlice"

export default function Ajouter() {
  const [nom, setNom] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const users = useSelector(s => s.users)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  function onSubmit(e){
    e.preventDefault()
    const id = users[users.length-1].id + 1
    dispatch(ajouter({ id, nom, username, email }))
    navigate("/")
  }

  return (
    <div>
      <h1 className="h4 mb-3">Ajouter </h1>
      <Form className="bg-dark text-white p-4 rounded-4" onSubmit={onSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Nom</Form.Label>
          <Form.Control onChange={e=>setNom(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control onChange={e=>setUsername(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="text" onChange={e=>setEmail(e.target.value)} />
        </Form.Group>
        <Button type="submit">submit</Button>
      </Form>
    </div>
  )
}
