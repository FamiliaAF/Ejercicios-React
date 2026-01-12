import { useEffect, useState } from "react";

function AvisoFugaz() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
   const timer = setTimeout(() => {
   setVisible(false);
   }, 3000);

   return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
   <div className="text-center text-xl">
   ¡Bienvenido a la clase! 👻
   </div>
  );
}

export default AvisoFugaz;
