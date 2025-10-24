import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import { useState } from "react"
import Button from "react-bootstrap/Button"
import Form from "react-bootstrap/Form"
import { modifier } from "./usersSlice"

export default function ModifierUser() {
  const { id } = useParams()
  const user = useSelector(s => s.users.find(u => u.id === Number(id)))

  const [nom, setNom] = useState(user.nom)
  const [username, setUsername] = useState(user.username)
  const [email, setEmail] = useState(user.email)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  function onSubmit(e){
    e.preventDefault()
    dispatch(modifier({ id: Number(id), nom, username, email }))
    navigate("/")
  }


  return (
    <div>
      <h1 className="h4 mb-3">Modifier</h1>
      <Form className="bg-dark text-white p-4 rounded-4" onSubmit={onSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Nom</Form.Label>
          <Form.Control value={nom} onChange={e=>setNom(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control value={username} onChange={e=>setUsername(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="text" value={email} onChange={e=>setEmail(e.target.value)} />
        </Form.Group>
        <Button type="submit">submit</Button>
      </Form>
    </div>
  )
}
