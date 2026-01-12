import { useState } from "react";

function useInterruptor() {
  const [encendido, setEncendido] = useState(false);

  const cambiar = () => {
    setEncendido(!encendido);
  };

  return [encendido, cambiar];
}

export default useInterruptor;
