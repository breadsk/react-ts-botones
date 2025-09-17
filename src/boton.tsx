
interface BotonProps {
    accion:string,
    estilo:string
}

export const Boton = ({accion,estilo}:BotonProps) => {
  return (
    <div className="mt-2">
      <button className={`btn ${estilo}`}>{accion}</button>
    </div>
  )
}

