
export default function Loader() {
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 9999,
      backgroundColor: 'var(--bg-main)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      animation: 'fadeOut 250ms ease-in 1550ms forwards'
    }}>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h1 
          className="anton-title"
          style={{
            fontSize: '64px',
            color: '#FFFFFF',
            margin: 0,
            lineHeight: 1,
            opacity: 0,
            animation: 'fadeIn 400ms ease-out forwards'
          }}
        >
          SUYA
        </h1>
        <div 
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '13px',
            color: 'var(--text-cream)',
            letterSpacing: '0.3em',
            marginTop: '8px',
            opacity: 0,
            transform: 'translateY(12px)',
            animation: 'slideDown 350ms ease-out 200ms forwards'
          }}
        >
          GRILL LOMÉ
        </div>
        <div style={{
          width: '120px',
          height: '1px',
          backgroundColor: 'transparent',
          marginTop: '32px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div 
            style={{
              position: 'absolute',
              top: 0, left: 0,
              height: '100%',
              backgroundColor: 'var(--accent-red)',
              width: '0%',
              animation: 'progress 800ms linear 300ms forwards'
            }}
          />
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes fadeOut {
          from { opacity: 1; visibility: visible; }
          to { opacity: 0; visibility: hidden; }
        }
      `}</style>
    </div>
  );
}
