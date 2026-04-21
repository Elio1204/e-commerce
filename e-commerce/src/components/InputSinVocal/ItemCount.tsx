import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";


// 1. Definimos qué recibe el hijo (Props)
interface Props {
  stock: number;
  onAdd: (cantidad: number) => void; 
}

// 2. Recibimos 'onAdd' en los paréntesis
export function ItemCount({ stock, onAdd }: Props) {

  const { addItem } = useContext(CartContext)

  const [count, setCount] = useState(1);

  const sumar = () => count < stock && setCount(count + 1);
  const restar = () => count > 1 && setCount(count - 1);

  return (
    <div style={{ border: '1px solid black', padding: '10px' }}>
      <button onClick={restar}>-</button>
      <span> {count} </span>
      <button onClick={sumar}>+</button>

      {/* 3. ¡ESTA ES LA CONEXIÓN! */}
      {/* Al clickear, llamamos a la función que nos dio el padre y le pasamos el 'count' actual */}
      <button onClick={() => addItem(count)}> 
        Confirmar Compra
      </button>
    </div>
  );
}