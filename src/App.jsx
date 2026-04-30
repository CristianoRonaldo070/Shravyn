import { useEffect, useRef, useState } from 'react';
import { Download, Terminal } from 'lucide-react';

function App() {
  const canvasRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#00FF41';
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('Downloading Shravyn_v1.0.apk... (Simulation)');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative">
      <canvas ref={canvasRef} className="matrix-canvas" />
      
      <div className="z-10 bg-hacker-black/80 p-8 rounded-xl border border-hacker-green/50 backdrop-blur-sm max-w-lg w-full text-center shadow-[0_0_15px_rgba(0,255,65,0.3)]">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full border-2 border-hacker-green flex items-center justify-center shadow-[0_0_10px_#00FF41]">
            <Terminal size={48} className="text-hacker-green" />
          </div>
        </div>
        
        <h1 className="text-5xl font-bold mb-2 glow-text glitch" data-text="SHRAVYN">SHRAVYN</h1>
        <p className="text-hacker-green/80 mb-8 font-mono text-sm border-b border-hacker-green/20 pb-4">
          SECURE. ENCRYPTED. ANONYMOUS.
        </p>

        <div className="bg-black/50 p-4 rounded text-left mb-8 border border-hacker-green/30 font-mono text-xs text-hacker-green/70">
          <p>{'>'} INITIALIZING SECURE CONNECTION...</p>
          <p>{'>'} BYPASSING FIREWALLS...</p>
          <p>{'>'} ACCESS GRANTED.</p>
          <p className="mt-2 text-hacker-green">Ready to download payload.</p>
        </div>

        <a 
          href="/Shravyn_v1.0.apk"
          download="Shravyn_v1.0.apk"
          onClick={() => setDownloading(true)}
          className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-black bg-hacker-green overflow-hidden rounded-md transition-all hover:bg-white hover:shadow-[0_0_20px_#00FF41] disabled:opacity-70 disabled:cursor-wait"
        >
          <div className="absolute inset-0 w-full h-full -ml-12 -mt-10 bg-white opacity-20 rotate-12 translate-x-[-150%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out"></div>
          {downloading ? (
            <span className="flex items-center gap-2">
              <span className="animate-pulse">DOWNLOADING...</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Download size={20} />
              DOWNLOAD APK
            </span>
          )}
        </a>
        
        <p className="mt-6 text-xs text-hacker-green/50">
          v1.0.0 | Size: 14.2 MB | Requires Android 8.0+
        </p>
      </div>
    </div>
  );
}

export default App;
