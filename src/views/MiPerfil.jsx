import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useAuth } from '../context/AuthContext';
import { useFavoritos } from '../context/FavoritosContext';
import { useProductos } from '../context/ProductosContext';
import OrdenService from '../services/OrdenService';
import ClienteService from '../services/ClienteService';

const objetivosLabels = {
  peso: 'Pérdida de peso',
  metabolico: 'Control metabólico',
  deportivo: 'Nutrición deportiva',
  vegano: 'Alimentación vegetariana / vegana'
};

function MiPerfil() {
  const { usuario, cerrarSesion } = useAuth();
  const { favoritos } = useFavoritos();
  const { productos } = useProductos();
  const navigate = useNavigate();

  const [perfil, setPerfil] = useState(null);
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    rut: '',
    fechaNacimiento: '',
    objetivo: ''
  });
  const [ordenes, setOrdenes] = useState([]);

  const productosFavoritos = productos.filter((p) => favoritos.includes(p.id));

  useEffect(() => {
    if (usuario && !usuario.esAdmin) {
      ClienteService.getMiPerfil()
        .then((res) => {
          setPerfil(res.data);
          setForm({
            nombre: res.data.nombre || '',
            apellido: res.data.apellido || '',
            rut: res.data.rut || '',
            fechaNacimiento: res.data.fechaNacimiento || '',
            objetivo: res.data.objetivo || ''
          });
        })
        .catch(() => {
          setPerfil(null);
        });

      OrdenService.misOrdenes().then(setOrdenes).catch(() => setOrdenes([]));
    }
  }, [usuario]);

  const handleCerrarSesion = () => {
    cerrarSesion();
    navigate('/login');
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGuardarPerfil = async (e) => {
    e.preventDefault();
    if (form.nombre.trim() === '' || !/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(form.nombre)) {
      alert('El nombre es obligatorio y solo debe contener letras');
      return;
    }
    if (form.apellido.trim() !== '' && !/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(form.apellido)) {
      alert('El apellido solo debe contener letras');
      return;
    }
    if (form.rut.trim() !== '' && !/^(0?[1-9][0-9]{6}|[1-9][0-9]{7})-[0-9kK]$/.test(form.rut)) {
      alert('El RUT debe tener el formato 12345678-9 (sin puntos y con guion)');
      return;
    }

    try {
      const res = await ClienteService.updateMiPerfil(form);
      setPerfil(res.data);
      setEditando(false);
      alert('Datos actualizados correctamente');
    } catch {
      alert('No se pudieron actualizar tus datos. Intenta de nuevo.');
    }
  };

  const nombreServicio = (idServicio) => {
    const prod = productos.find((p) => p.id === idServicio);
    return prod ? prod.nombre : `Plan #${idServicio}`;
  };

  if (usuario?.esAdmin) {
    return (
      <main id="contenido">
        <section className="seccion">
          <h2>Mi Perfil</h2>
          <p>Sesión de administrador iniciada como <strong>{usuario.email}</strong>.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/admin" className="btn-principal" style={{ width: 'auto' }}>Ir al Panel de Admin</Link>
            <button className="btn-secundario" style={{ width: 'auto' }} onClick={handleCerrarSesion}>Cerrar sesión</button>
          </div>
        </section>
      </main>
    );
  }

  const datosMostrados = perfil || usuario || {};

  return (
    <main id="contenido">
      <section className="seccion" style={{ textAlign: 'left' }}>
        <h2 style={{ textAlign: 'center' }}>Mi Perfil de Cliente</h2>
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ flex: 1, minWidth: '280px', maxWidth: '480px' }}>
            {!editando ? (
              <>
                {usuario?.username && <p><strong>Usuario:</strong> {usuario.username}</p>}
                <p><strong>Nombre:</strong> {datosMostrados.nombre} {datosMostrados.apellido}</p>
                <p><strong>RUT:</strong> {datosMostrados.rut || '-'}</p>
                <p><strong>Correo:</strong> {datosMostrados.email || usuario?.email}</p>
                <p><strong>Fecha de nacimiento:</strong> {datosMostrados.fechaNacimiento || '-'}</p>
                <p><strong>Objetivo nutricional:</strong> {objetivosLabels[datosMostrados.objetivo] || datosMostrados.objetivo || '-'}</p>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px', flexWrap: 'wrap' }}>
                  <button className="btn-principal" style={{ width: 'auto' }} onClick={() => setEditando(true)}>
                    Editar mis datos
                  </button>
                  <button className="btn-secundario" style={{ width: 'auto' }} onClick={handleCerrarSesion}>
                    Cerrar sesión
                  </button>
                </div>
              </>
            ) : (
              <Form onSubmit={handleGuardarPerfil}>
                <Form.Group className="mb-2" controlId="perfilNombre">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control type="text" className="caja" name="nombre" value={form.nombre} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-2" controlId="perfilApellido">
                  <Form.Label>Apellido</Form.Label>
                  <Form.Control type="text" className="caja" name="apellido" value={form.apellido} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-2" controlId="perfilRut">
                  <Form.Label>RUT (sin puntos, con guion)</Form.Label>
                  <Form.Control type="text" className="caja" name="rut" value={form.rut} onChange={handleChange} placeholder="12345678-9" />
                </Form.Group>

                <Form.Group className="mb-2" controlId="perfilFecha">
                  <Form.Label>Fecha de nacimiento</Form.Label>
                  <Form.Control type="date" className="caja" name="fechaNacimiento" value={form.fechaNacimiento} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="perfilObjetivo">
                  <Form.Label>Objetivo nutricional</Form.Label>
                  <Form.Select className="caja" name="objetivo" value={form.objetivo} onChange={handleChange}>
                    <option value="">-- Seleccione su objetivo --</option>
                    <option value="peso">Pérdida de peso</option>
                    <option value="metabolico">Control metabólico</option>
                    <option value="deportivo">Nutrición deportiva</option>
                    <option value="vegano">Alimentación vegetariana / vegana</option>
                  </Form.Select>
                </Form.Group>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Button type="submit" className="btn-principal" style={{ width: 'auto' }}>Guardar cambios</Button>
                  <Button type="button" className="btn-secundario" style={{ width: 'auto' }} onClick={() => setEditando(false)}>Cancelar</Button>
                </div>
              </Form>
            )}
          </div>

          <div style={{ flex: 1, minWidth: '250px', maxWidth: '350px' }}>
            <h3>♥ Favoritos</h3>
            {productosFavoritos.length === 0 && <p>Aún no tienes productos favoritos.</p>}
            <ul>
              {productosFavoritos.map((p) => (
                <li key={p.id}>
                  <Link to={`/producto/${p.id}`}>{p.nombre}</Link> — ${p.precio.toLocaleString('es-CL')}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h3>📋 Mis Órdenes</h3>
          {ordenes.length === 0 && <p>Aún no tienes órdenes registradas.</p>}
          <ul>
            {ordenes.map((orden) => (
              <li key={orden.id} style={{ marginBottom: '10px' }}>
                <strong>Orden #{orden.id}</strong> — {new Date(orden.fecha).toLocaleDateString('es-CL')} — Total: ${orden.total.toLocaleString('es-CL')}
                {orden.detalles && orden.detalles.length > 0 && (
                  <ul>
                    {orden.detalles.map((d) => (
                      <li key={d.id}>
                        {nombreServicio(d.idServicio)} × {d.cantidad} (${(d.precioUnitario * d.cantidad).toLocaleString('es-CL')})
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default MiPerfil;
