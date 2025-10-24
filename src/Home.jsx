import { useDispatch, useSelector } from "react-redux";
import { supprimer } from "./usersSlice";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Home() {
  const users = useSelector(state => state.users);
  const dispatch = useDispatch();

  const [page, setPage] = useState(1);
  const size = 5;

  const totalPages = Math.max(1, Math.ceil(users.length / size));
  const start = (page - 1) * size;
  const end = start + size;
  const pageItems = users.slice(start, end);

  const prev = () => setPage(p => (p > 1 ? p - 1 : 1));
  const next = () => setPage(p => (p < totalPages ? p + 1 : totalPages));

  return (
    <div>
      <h1 className="h4 mb-3">Liste des utilisateurs</h1>


      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Username</th>
              <th>Email</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nom}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td className="text-center d-flex gap-2 justify-content-center">
                  <Link className="btn btn-sm btn-outline-primary" to={`/modifier/${u.id}`}>
                    Modifier
                  </Link>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => dispatch(supprimer(u.id))}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}

            {pageItems.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  Aucun utilisateur
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button className="btn btn-outline-secondary btn-sm" onClick={prev} disabled={page === 1}>
          Prev
        </button>
        <span>Page {page} / {totalPages}</span>
        <button className="btn btn-outline-secondary btn-sm" onClick={next} disabled={page === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}
