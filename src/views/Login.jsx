import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [pass, setPass] = useState('');
  const [errorMensaje, setErrorMensaje] = useState('');
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMensaje('');

    if (nombreUsuario.trim() === '') {
      const msg = 'El usuario no puede estar vacío';
      setErrorMensaje(msg);
      alert(msg);
      return;
    }

    if (pass.trim() === '') {
      const msg = 'La contraseña no puede estar vacía';
      setErrorMensaje(msg);
      alert(msg);
      return;
    }

    iniciarSesion(nombreUsuario, pass).then((resultado) => {
      if (!resultado.exito) {
        setErrorMensaje(resultado.mensaje);
        alert(resultado.mensaje);
        setPass('');
        return;
      }

      alert('Inicio de sesión exitoso!');
      navigate(resultado.esAdmin ? '/admin' : '/perfil');
    });
  };

  return (
    <main id="contenido">
      <div className="formulario-contenedor">
        <Form onSubmit={handleSubmit}>
          <fieldset>
            <legend>Iniciar Sesión</legend>

            <Form.Group className="mb-3" controlId="usuario">
              <Form.Label>Usuario: </Form.Label>
              <Form.Control
                type="text"
                className="caja"
                placeholder="Ej: admin"
                autoComplete="username"
                value={nombreUsuario}
                onChange={(e) => setNombreUsuario(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="pass">
              <Form.Label>Contraseña: </Form.Label>
              <Form.Control
                type="password"
                className="caja"
                placeholder="Ingrese su contraseña"
                autoComplete="current-password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                required
              />
            </Form.Group>

            {errorMensaje && (
              <div className="alert alert-danger py-2" role="alert">
                {errorMensaje}
              </div>
            )}

            <Button type="submit" className="btn-principal" style={{ marginTop: '10px' }}>
              Ingresar
            </Button>

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <p>¿No tienes una cuenta? <Link to="/registro">Regístrate aquí</Link></p>
              <p><Link to="/">Volver al inicio</Link></p>
            </div>
          </fieldset>
        </Form>
      </div>
    </main>
  );
}

export default Login;
