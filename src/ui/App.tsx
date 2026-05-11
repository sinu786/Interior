// src/ui/App.tsx
import React, { useEffect, useRef, useState } from 'react'
import { initViewer, disposeViewer, type ViewerHandle } from '../viewer'

export default function App() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [handle, setHandle] = useState<ViewerHandle | null>(null)
  const [scale] = useState<number>(1)

  useEffect(() => {
    let cleanup = () => {}
    ;(async () => {
      if (!mountRef.current) return
      try {
        const h = await initViewer(mountRef.current, {
          modelUrl: '/assets/model.glb',
          hdriUrl: '/assets/asd.hdr',
          showHDRIBackground: true,
          initialModelScale: scale,
          navmeshUrl: '/assets/navmesh.glb',
        })
        setHandle(h)
        cleanup = () => disposeViewer(h)
      } catch (e) {
        console.error(e)
      }
    })()
    return () => cleanup()
  }, [scale])

  // Keep scene scale in sync when user drags the slider
  useEffect(() => {
    handle?.setModelScale?.(scale)
  }, [scale, handle])

  return (
    <>

      <div
        className="footer"
        style={{
          position: 'fixed',
          right: 12,
          bottom: 12,
          zIndex: 10,
          padding: '6px 10px',
          background: 'rgba(0,0,0,0.35)',
          color: '#fff',
          borderRadius: 6,
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
          fontSize: 12,
          pointerEvents: 'auto',
        }}
      >
        VR • AR • Desktop • Mobile — Three.js
      </div>

      {/* Mount target */}
      <div
        ref={mountRef}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          background: '#0f1116',
        }}
      />
    </>
  )
}
