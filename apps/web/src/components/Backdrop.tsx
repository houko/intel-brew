// Slowly drifting amber and blue glows behind a faint grid; a soft light band sweeps down the grid now and then. Only transforms and opacity animate, and everything stays still when reduced motion is on.
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-[30vh] -left-[15vw] size-[70vw] max-w-240 max-h-240 animate-drift-1 bg-[radial-gradient(circle,rgb(255_181_71/0.2),transparent_62%)] will-change-transform motion-reduce:animate-none" />
      <div className="absolute -top-[20vh] -right-[20vw] size-[65vw] max-w-220 max-h-220 animate-drift-2 bg-[radial-gradient(circle,rgb(91_141_239/0.18),transparent_62%)] will-change-transform motion-reduce:animate-none" />
      <div className="absolute top-[35vh] left-[25vw] size-[50vw] max-w-180 max-h-180 animate-drift-3 bg-[radial-gradient(circle,rgb(240_138_36/0.08),transparent_60%)] will-change-transform motion-reduce:animate-none" />
      <div className="absolute inset-0 mask-[radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent_75%)]">
        <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.08)_1px,transparent_1px)] bg-size-[56px_56px] opacity-50" />
        <div className="absolute inset-x-0 top-0 h-48 animate-sweep bg-linear-to-b from-transparent via-brew/10 to-transparent will-change-transform motion-reduce:hidden" />
      </div>
    </div>
  )
}
