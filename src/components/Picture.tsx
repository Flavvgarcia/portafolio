export default () => {
  return (
    // Agregamos la clase "group" para controlar múltiples animaciones a la vez
    <div className="group relative flex items-center justify-center w-full h-full overflow-hidden bg-neutral-2">
      
      {/* Overlay de luz pulsante (se activa al pasar el mouse) */}
      <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 bg-primary-9/20 mix-blend-overlay transition-opacity duration-700 pointer-events-none animate-pulse"></div>

      {/* Sombra interior permanente para darle profundidad tipo "marco" */}
      <div className="absolute inset-0 z-10 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]"></div>

      <img
        src="/perfil.jpeg"
        alt="Foto de perfil de Flavio Garcia Herrera"
        // Agregamos group-hover:scale-105 y estiramos la duración a 700ms
        className="w-full h-full object-cover filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-in-out transform"
      />
    </div>
  );
};