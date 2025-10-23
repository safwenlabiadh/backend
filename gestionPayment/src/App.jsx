import React, { useEffect, useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ nom: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/formateur");
      setUsers(res.data);
    } catch (err) {
      setError("Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nom.trim() || !form.email.trim()) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    try {
      setError("");
      const res = await axios.post("http://localhost:5000/formateur", form);
      setUsers([...users, res.data]);
      setForm({ nom: "", email: "" });
    } catch (err) {
      setError("Erreur lors de l'ajout de l'utilisateur");
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100">
      <div className="container py-5">
        {/* Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 text-primary fw-bold mb-3">
              <i className="bi bi-people-fill me-3"></i>
              Gestion des Utilisateurs
            </h1>
            <p className="lead text-muted">
              Ajoutez et gérez vos utilisateurs facilement
            </p>
          </div>
        </div>

        <div className="row justify-content-center">
          {/* Formulaire */}
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card shadow-lg border-0">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="card-title mb-0">
                  <i className="bi bi-person-plus me-2"></i>
                  Ajouter un utilisateur
                </h5>
              </div>
              <div className="card-body p-4">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    <div>{error}</div>
                  </div>
                )}
                
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="nom" className="form-label fw-semibold">
                      Nom complet
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-person"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        id="nom"
                        placeholder="Entrez le nom"
                        value={form.nom}
                        onChange={(e) => setForm({ ...form, nom: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Adresse email
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-envelope"></i>
                      </span>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="Entrez l'email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary w-100 py-2 fw-semibold"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Ajout en cours...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-plus-circle me-2"></i>
                        Ajouter l'utilisateur
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Liste des utilisateurs */}
          <div className="col-lg-8 col-md-6">
            <div className="card shadow-lg border-0">
              <div className="card-header bg-success text-white py-3">
                <h5 className="card-title mb-0 d-flex justify-content-between align-items-center">
                  <span>
                    <i className="bi bi-list-ul me-2"></i>
                    Liste des utilisateurs
                  </span>
                  <span className="badge bg-light text-success fs-6">
                    {users.length} utilisateur{users.length !== 1 ? 's' : ''}
                  </span>
                </h5>
              </div>
              <div className="card-body p-0">
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Chargement...</span>
                    </div>
                    <p className="mt-2 text-muted">Chargement des utilisateurs...</p>
                  </div>
                ) : users.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-people display-1 text-muted"></i>
                    <p className="mt-3 text-muted">Aucun utilisateur trouvé</p>
                    <p className="text-muted">Ajoutez votre premier utilisateur !</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover mb-0">
                      <thead className="table-light">
                        <tr>
                          <th scope="col" className="ps-4">Nom</th>
                          <th scope="col">Email</th>
                          <th scope="col" className="text-center">Statut</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u._id} className="align-middle">
                            <td className="ps-4 fw-semibold">
                              <i className="bi bi-person-circle me-2 text-primary"></i>
                              {u.nom}
                            </td>
                            <td>
                              <i className="bi bi-envelope me-2 text-muted"></i>
                              {u.email}
                            </td>
                            <td className="text-center">
                              <span className="badge bg-success bg-opacity-10 text-success">
                                <i className="bi bi-check-circle me-1"></i>
                                Actif
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="row mt-5">
          <div className="col-12 text-center">
            <p className="text-muted">
              <small>
                © 2024 Gestion des Utilisateurs. Tous droits réservés.
              </small>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;