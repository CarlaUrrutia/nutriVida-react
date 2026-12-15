import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { FavoritosProvider } from '../context/FavoritosContext';
import { CarritoProvider } from '../context/CarritoContext';
import TarjetaProducto from './TarjetaProducto';

const productoDemo = {
  id: 1,
  imagen: '/test.jpg',
  nombre: 'Pérdida de Peso',
  descripcion: 'Plan nutricional personalizado con evaluación inicial.',
  precio: 25000
};

function renderTarjeta() {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <FavoritosProvider>
          <CarritoProvider>
            <TarjetaProducto {...productoDemo} />
          </CarritoProvider>
        </FavoritosProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

describe('TarjetaProducto', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('Debe renderizar nombre, descripción y precio formateado del plan', () => {
    renderTarjeta();

    expect(screen.getByText('Pérdida de Peso')).toBeInTheDocument();
    expect(screen.getByText('Plan nutricional personalizado con evaluación inicial.')).toBeInTheDocument();
    expect(screen.getByText('$25.000')).toBeInTheDocument();
  });

  it('Debe incluir enlace de detalle hacia /producto/1', () => {
    renderTarjeta();

    const enlace = screen.getByRole('link', { name: /Ver Detalle/i });
    expect(enlace).toHaveAttribute('href', '/producto/1');
  });

  it('Debe mostrar notificación Toast al agregar el plan al carrito', () => {
    renderTarjeta();

    fireEvent.click(screen.getByRole('button', { name: /Agregar al Carrito/i }));
    expect(screen.getByText('¡Agregado al carrito!')).toBeInTheDocument();
  });

  it('Debe permitir marcar y desmarcar favorito cuando hay sesión USER activa', () => {
    localStorage.setItem('nutrivida_sesion', JSON.stringify({
      username: 'juan',
      rol: 'USER',
      esAdmin: false,
      token: 'jwt-demo'
    }));

    renderTarjeta();

    const btnFav = screen.getByRole('button', { name: /Agregar a favoritos/i });
    fireEvent.click(btnFav);
    expect(screen.getByRole('button', { name: /Quitar de favoritos/i })).toBeInTheDocument();
  });
});
