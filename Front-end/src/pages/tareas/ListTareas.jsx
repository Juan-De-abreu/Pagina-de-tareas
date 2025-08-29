import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const API = 'http://localhost:8081/api/tareas';

const ListTareas = () => {
    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getDatos = async () => {
        try {
            const response = await fetch(API);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setDatos(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };
    useEffect(() => {
        getDatos();
    }, []);

    const formatearFecha = (fechaStr) => {
        if (!fechaStr) return 'Sin fecha';
        const [year, month, day] = fechaStr.split('-');
        return `${day}/${month}/${year.slice(-2)}`; // Ej: 05/04/25
    };
    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando Personajes...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Personajes</h4>
                <p>{error}</p>
            </div>
        );
    }
  return (
    <div className="container">
        <h4 className="text-center py-5">Tareas</h4>
        <div className="row">
            {datos.map((item) => (
                <div className="col-md-3 mb-4" key={item.id}>
                    <div className="card h-100 shadow-sm border-light">
                        <div className="card-body text-center">
                            <h5 className="card-title">{item.tarea}
                                {item.completado === "Si" ? "✅" : "🔴"}
                            </h5>
                            <p className="card-text text-muted">
                                <strong>Fecha:</strong> {formatearFecha(item.fechacreacion)}
                            </p>
                            <p className="card-text">
                                <strong>Estado:</strong>{' '}
                                <span
                                    className={`badge bg-${
                                        item.completado === "Si" ? "success" : "danger"
                                    }`}
                                    >
                                        {item.completado === "Si" ? " Completada" : " Pendiente"}
                                    </span>
                            </p>
                        
                        </div>
                        <div className="card-footer text-center">
                            <Link to={`/tareas/${item.id}`} className="btn btn-outline-info btn-sm me-2">Detalles</Link>
                            <a href="#" className="btn btn-outline-success btn-sm" data-bs-toggle="modal" data-bs-target={`#${item.id}`}>Modal</a>
                        </div>
                    </div>


                    <div className="modal fade" id={item.id} tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">{item.tarea}</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                        </div>
                        <div className="modal-body">
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">{item.tarea}
                                        {item.completado === "Si" ? "✅" : "🔴"}
                                    </h5>
                                    <p className="card-text text-success"><strong>Asignado a:</strong> {item.nombre}</p>
                                    <p className="card-text"><strong>Descripción:</strong> {item.descripcion}</p>
                                    <p className="card-text"><strong>Fecha de Creación:</strong> {formatearFecha(item.fechacreacion)}</p>
                                    <p className="card-text"><strong>Fecha de Realización:</strong> {formatearFecha(item.fecharealizacion)}</p>
                                    <p className="card-text">
                                        <strong>Estado:</strong>{' '}
                                        <span
                                            className={`badge bg-${
                                                item.completado === "Si" ? "success" : "danger"
                                            }`}
                                        >
                                            {item.completado === "Si" ? "Completada" : "Pendiente"}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>

                        </div>
                        </div>
                    </div>
                    </div>



                    
                </div>
            ))}
        </div>

    </div>
)
}

export default ListTareas