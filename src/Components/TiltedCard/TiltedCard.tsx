import { useRef } from "react";

interface TiltedCardProps {
  imageSrc: string;
  altText?: string;
  captionText?: string;
  containerHeight?: string;
  containerWidth?: string;
  imageHeight?: string;
  imageWidth?: string;
  scaleOnHover?: number;
  rotateAmplitude?: number;
  showMobileWarning?: boolean;
  showTooltip?: boolean;
  overlayContent?: React.ReactNode;
  displayOverlayContent?: boolean;
  onClick?: () => void;
}

export default function TiltedCard({
  imageSrc,
  altText = "Tilted card image",
  captionText = "",
  containerHeight = "300px",
  containerWidth = "100%",
  imageHeight = "300px",
  imageWidth = "300px",
  scaleOnHover = 1.05,
  rotateAmplitude = 10,
  showMobileWarning = false,
  showTooltip = true,
  overlayContent = null,
  displayOverlayContent = false,
  onClick = () => {},
}: TiltedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current || !innerRef.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    const rx = (offsetY / (rect.height / 2)) * -rotateAmplitude;
    const ry = (offsetX / (rect.width / 2)) * rotateAmplitude;
    innerRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(${scaleOnHover})`;

    if (tooltipRef.current) {
      tooltipRef.current.style.left = `${e.clientX - rect.left}px`;
      tooltipRef.current.style.top = `${e.clientY - rect.top}px`;
    }
  }

  function handleMouseEnter() {
    if (tooltipRef.current) tooltipRef.current.style.opacity = "1";
  }

  function handleMouseLeave() {
    if (!innerRef.current) return;
    innerRef.current.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
    if (tooltipRef.current) tooltipRef.current.style.opacity = "0";
  }

  return (
    <figure
      ref={ref}
      className="relative flex flex-col items-center justify-center cursor-pointer"
      style={{ height: containerHeight, width: containerWidth, perspective: "800px" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {showMobileWarning && (
        <div className="absolute top-4 text-center text-sm block sm:hidden">
          This effect is not optimized for mobile. Check on desktop.
        </div>
      )}

      <div
        ref={innerRef}
        className="relative w-full h-full"
        style={{
          width: imageWidth,
          height: imageHeight,
          transformStyle: "preserve-3d",
          transition: "transform 0.15s ease-out",
          willChange: "transform",
        }}
      >
        <img
          src={imageSrc}
          alt={altText}
          className="absolute top-0 left-0 w-full h-full object-cover rounded-[15px]"
          style={{ width: imageWidth, height: imageHeight }}
          loading="lazy"
        />

        {displayOverlayContent && overlayContent && (
          <div
            className="absolute inset-0 z-[2] flex items-end justify-center p-4"
            style={{ transform: "translateZ(30px)" }}
          >
            {overlayContent}
          </div>
        )}
      </div>

      {showTooltip && (
        <span
          ref={tooltipRef}
          className="pointer-events-none absolute rounded px-2 py-1 text-[10px] text-[#2d2d2d] bg-white opacity-0 z-[3] hidden sm:block"
          style={{ transition: "opacity 0.2s ease", position: "absolute" }}
        >
          {captionText}
        </span>
      )}
    </figure>
  );
}



