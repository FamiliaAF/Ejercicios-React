import useInterruptor from "./useInterruptor";

function Bombilla() {
  const [encendido, cambiar] = useInterruptor();

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-2xl">
        {encendido ? "💡 Encendido" : "⚫ Apagado"}
      </p>

      <button
        onClick={cambiar}
        className="text-black rounded-full border-2 border-black p-3"
      >
        Interruptor
      </button>
    </div>
  );
}

export default Bombilla;
