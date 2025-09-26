export default function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* soft gradient blobs */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-primary-500/20 blur-3xl" />
      <div className="absolute top-40 -right-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

      {/* subtle grid mask */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)'
        }}
      />
    </div>
  )
}
