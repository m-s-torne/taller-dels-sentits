interface TriangleButtonProps {
  triangleRotation?: string;
  onClick: () => void;
  color?: 'lilac' | 'scampi' | 'shakespeare';
  label?: string;
}

export const TriangleButton = ({ triangleRotation = "rotate(0deg)", onClick, color = 'lilac', label = "Mostrar més contingut" }: TriangleButtonProps) => {
  const colorClasses = {
    lilac: 'text-lilac hover:text-lilac/70',
    scampi: 'text-scampi hover:text-scampi/70',
    shakespeare: 'text-shakespeare hover:text-shakespeare/70'
  };

  return (
    <button
      onClick={onClick}
      className={`${colorClasses[color]} cursor-pointer`}
      aria-label={label}
    >
      <div 
        className="transform transition-all duration-300 ease-out hover:scale-110"
        style={{
          transform: triangleRotation
        }}
      >
        {/* Triángulo hacia abajo - relleno sólido */}
        <svg
          width="40"
          height="16"
          viewBox="0 0 40 16"
          fill="currentColor"
          className="mx-auto"
          aria-hidden="true"
        >
          <path d="M20 14L38 2L2 2Z" />
        </svg>
      </div>
    </button>
  );
};
