import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Boton } from './boton'

import 'bootstrap/dist/css/bootstrap.min.css';



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Boton accion = "Guardar" estilo="btn-primary"/>
    <Boton accion = "Eliminar" estilo="btn-danger" />
    <Boton accion = "Mostrar" estilo="btn-warning"/>
  </StrictMode>,
)
