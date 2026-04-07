export default function AnimatedCube() {
  return (
    <div className="flex items-center justify-center w-full h-96">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');

        @keyframes rotateCube {
          0% {
            transform: rotateX(0deg) rotateY(0deg);
          }
          100% {
            transform: rotateX(360deg) rotateY(360deg);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes particleEmit {
          0% {
            opacity: 0;
            transform: translateZ(120px) scale(0.1) rotate(0deg);
          }
          10% {
            opacity: 0.6;
            transform: translateZ(140px) scale(0.7) rotate(5deg);
          }
          30% {
            opacity: 0.3;
            transform: translateZ(180px) scale(1.0) rotate(15deg);
          }
          60% {
            opacity: 0.1;
            transform: translateZ(240px) scale(1.5) rotate(30deg);
          }
          100% {
            opacity: 0;
            transform: translateZ(320px) scale(2.2) rotate(45deg);
          }
        }

        @keyframes particleEmit2 {
          0% {
            opacity: 0;
            transform: rotateY(90deg) translateZ(120px) scale(0.1) rotate(0deg);
          }
          10% {
            opacity: 0.6;
            transform: rotateY(90deg) translateZ(140px) scale(0.7) rotate(-5deg);
          }
          30% {
            opacity: 0.3;
            transform: rotateY(90deg) translateZ(180px) scale(1.0) rotate(-15deg);
          }
          60% {
            opacity: 0.1;
            transform: rotateY(90deg) translateZ(240px) scale(1.5) rotate(-30deg);
          }
          100% {
            opacity: 0;
            transform: rotateY(90deg) translateZ(320px) scale(2.2) rotate(-45deg);
          }
        }

        @keyframes particleEmit3 {
          0% {
            opacity: 0;
            transform: rotateX(90deg) translateZ(120px) scale(0.1) rotate(0deg);
          }
          10% {
            opacity: 0.6;
            transform: rotateX(90deg) translateZ(140px) scale(0.7) rotate(8deg);
          }
          30% {
            opacity: 0.3;
            transform: rotateX(90deg) translateZ(180px) scale(1.0) rotate(20deg);
          }
          60% {
            opacity: 0.1;
            transform: rotateX(90deg) translateZ(240px) scale(1.5) rotate(35deg);
          }
          100% {
            opacity: 0;
            transform: rotateX(90deg) translateZ(320px) scale(2.2) rotate(50deg);
          }
        }

        @keyframes particleEmit4 {
          0% {
            opacity: 0;
            transform: rotateY(-90deg) translateZ(120px) scale(0.1) rotate(0deg);
          }
          10% {
            opacity: 0.6;
            transform: rotateY(-90deg) translateZ(140px) scale(0.7) rotate(-8deg);
          }
          30% {
            opacity: 0.3;
            transform: rotateY(-90deg) translateZ(180px) scale(1.0) rotate(-20deg);
          }
          60% {
            opacity: 0.1;
            transform: rotateY(-90deg) translateZ(240px) scale(1.5) rotate(-35deg);
          }
          100% {
            opacity: 0;
            transform: rotateY(-90deg) translateZ(320px) scale(2.2) rotate(-50deg);
          }
        }

        @keyframes particleEmit5 {
          0% {
            opacity: 0;
            transform: rotateX(-90deg) translateZ(120px) scale(0.1) rotate(0deg);
          }
          10% {
            opacity: 0.6;
            transform: rotateX(-90deg) translateZ(140px) scale(0.7) rotate(12deg);
          }
          30% {
            opacity: 0.3;
            transform: rotateX(-90deg) translateZ(180px) scale(1.0) rotate(25deg);
          }
          60% {
            opacity: 0.1;
            transform: rotateX(-90deg) translateZ(240px) scale(1.5) rotate(40deg);
          }
          100% {
            opacity: 0;
            transform: rotateX(-90deg) translateZ(320px) scale(2.2) rotate(55deg);
          }
        }

        @keyframes particleEmit6 {
          0% {
            opacity: 0;
            transform: translateZ(-120px) scale(0.1) rotate(0deg);
          }
          10% {
            opacity: 0.6;
            transform: translateZ(-140px) scale(0.7) rotate(-12deg);
          }
          30% {
            opacity: 0.3;
            transform: translateZ(-180px) scale(1.0) rotate(-25deg);
          }
          60% {
            opacity: 0.1;
            transform: translateZ(-240px) scale(1.5) rotate(-40deg);
          }
          100% {
            opacity: 0;
            transform: translateZ(-320px) scale(2.2) rotate(-55deg);
          }
        }

        .cube-container {
          perspective: 1000px;
          width: 200px;
          height: 200px;
          animation: float 6s ease-in-out infinite;
          position: relative;
        }

        @media (min-width: 1024px) {
          .cube-container {
            width: 300px;
            height: 300px;
          }
        }

        .cube {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          animation: rotateCube 8s linear infinite;
        }

        .cube-face {
          position: absolute;
          width: 200px;
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          font-weight: 700;
          font-family: 'Space Mono', monospace;
          color: white;
          opacity: 1;
          border: 3px solid #000;
          background: #000;
        }

        @media (min-width: 1024px) {
          .cube-face {
            width: 300px;
            height: 300px;
            font-size: 36px;
          }
        }

        .face-front {
          transform: translateZ(100px);
          background: #000;
          border: 3px solid #333;
        }

        .face-back {
          transform: rotateY(180deg) translateZ(100px);
          background: #000;
          border: 3px solid #333;
        }

        .face-right {
          transform: rotateY(90deg) translateZ(100px);
          background: #000;
          border: 3px solid #333;
        }

        .face-left {
          transform: rotateY(-90deg) translateZ(100px);
          background: #000;
          border: 3px solid #333;
        }

        .face-top {
          transform: rotateX(90deg) translateZ(100px);
          background: #000;
          border: 3px solid #333;
        }

        .face-bottom {
          transform: rotateX(-90deg) translateZ(100px);
          background: #000;
          border: 3px solid #333;
        }

        @media (min-width: 1024px) {
          .face-front {
            transform: translateZ(150px);
          }
          .face-back {
            transform: rotateY(180deg) translateZ(150px);
          }
          .face-right {
            transform: rotateY(90deg) translateZ(150px);
          }
          .face-left {
            transform: rotateY(-90deg) translateZ(150px);
          }
          .face-top {
            transform: rotateX(90deg) translateZ(150px);
          }
          .face-bottom {
            transform: rotateX(-90deg) translateZ(150px);
          }
        }

        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          background: rgba(0, 0, 0, 0.7);
          border-radius: 50%;
          filter: blur(0.3px);
          pointer-events: none;
          animation-duration: 4s;
          animation-timing-function: ease-out;
          animation-iteration-count: infinite;
        }

        /* Add size variation for organic look */
        .particle:nth-child(2n) { width: 3px; height: 3px; }
        .particle:nth-child(3n) { width: 1.5px; height: 1.5px; }
        .particle:nth-child(5n) { width: 2.5px; height: 2.5px; }

        /* Particle emission from different faces with varied timing */
        .particle:nth-child(1) { animation-name: particleEmit; animation-delay: 0s; opacity: 0.8; }
        .particle:nth-child(2) { animation-name: particleEmit2; animation-delay: 0.7s; opacity: 0.6; }
        .particle:nth-child(3) { animation-name: particleEmit3; animation-delay: 1.2s; opacity: 0.9; }
        .particle:nth-child(4) { animation-name: particleEmit4; animation-delay: 1.8s; opacity: 0.5; }
        .particle:nth-child(5) { animation-name: particleEmit5; animation-delay: 2.3s; opacity: 0.7; }
        .particle:nth-child(6) { animation-name: particleEmit6; animation-delay: 2.9s; opacity: 0.8; }
        .particle:nth-child(7) { animation-name: particleEmit; animation-delay: 0.4s; opacity: 0.6; }
        .particle:nth-child(8) { animation-name: particleEmit2; animation-delay: 1.1s; opacity: 0.9; }
        .particle:nth-child(9) { animation-name: particleEmit3; animation-delay: 1.6s; opacity: 0.5; }
        .particle:nth-child(10) { animation-name: particleEmit4; animation-delay: 2.2s; opacity: 0.7; }
        .particle:nth-child(11) { animation-name: particleEmit5; animation-delay: 2.7s; opacity: 0.8; }
        .particle:nth-child(12) { animation-name: particleEmit6; animation-delay: 3.3s; opacity: 0.6; }

        @media (min-width: 1024px) {
          .particle:nth-child(1) { animation-name: particleEmit; animation-delay: 0s; opacity: 0.8; }
          .particle:nth-child(2) { animation-name: particleEmit2; animation-delay: 0.7s; opacity: 0.6; }
          .particle:nth-child(3) { animation-name: particleEmit3; animation-delay: 1.2s; opacity: 0.9; }
          .particle:nth-child(4) { animation-name: particleEmit4; animation-delay: 1.8s; opacity: 0.5; }
          .particle:nth-child(5) { animation-name: particleEmit5; animation-delay: 2.3s; opacity: 0.7; }
          .particle:nth-child(6) { animation-name: particleEmit6; animation-delay: 2.9s; opacity: 0.8; }
          .particle:nth-child(7) { animation-name: particleEmit; animation-delay: 0.4s; opacity: 0.6; }
          .particle:nth-child(8) { animation-name: particleEmit2; animation-delay: 1.1s; opacity: 0.9; }
          .particle:nth-child(9) { animation-name: particleEmit3; animation-delay: 1.6s; opacity: 0.5; }
          .particle:nth-child(10) { animation-name: particleEmit4; animation-delay: 2.2s; opacity: 0.7; }
          .particle:nth-child(11) { animation-name: particleEmit5; animation-delay: 2.7s; opacity: 0.8; }
          .particle:nth-child(12) { animation-name: particleEmit6; animation-delay: 3.3s; opacity: 0.6; }
        }

        /* Desktop particle animations with larger distances */
        @media (min-width: 1024px) {
          @keyframes particleEmit {
            0% { opacity: 0; transform: translateZ(180px) scale(0.1) rotate(0deg); }
            10% { opacity: 0.6; transform: translateZ(210px) scale(0.7) rotate(5deg); }
            30% { opacity: 0.3; transform: translateZ(270px) scale(1.0) rotate(15deg); }
            60% { opacity: 0.1; transform: translateZ(360px) scale(1.5) rotate(30deg); }
            100% { opacity: 0; transform: translateZ(480px) scale(2.2) rotate(45deg); }
          }

          @keyframes particleEmit2 {
            0% { opacity: 0; transform: rotateY(90deg) translateZ(180px) scale(0.1) rotate(0deg); }
            10% { opacity: 0.6; transform: rotateY(90deg) translateZ(210px) scale(0.7) rotate(-5deg); }
            30% { opacity: 0.3; transform: rotateY(90deg) translateZ(270px) scale(1.0) rotate(-15deg); }
            60% { opacity: 0.1; transform: rotateY(90deg) translateZ(360px) scale(1.5) rotate(-30deg); }
            100% { opacity: 0; transform: rotateY(90deg) translateZ(480px) scale(2.2) rotate(-45deg); }
          }

          @keyframes particleEmit3 {
            0% { opacity: 0; transform: rotateX(90deg) translateZ(180px) scale(0.1) rotate(0deg); }
            10% { opacity: 0.6; transform: rotateX(90deg) translateZ(210px) scale(0.7) rotate(8deg); }
            30% { opacity: 0.3; transform: rotateX(90deg) translateZ(270px) scale(1.0) rotate(20deg); }
            60% { opacity: 0.1; transform: rotateX(90deg) translateZ(360px) scale(1.5) rotate(35deg); }
            100% { opacity: 0; transform: rotateX(90deg) translateZ(480px) scale(2.2) rotate(50deg); }
          }

          @keyframes particleEmit4 {
            0% { opacity: 0; transform: rotateY(-90deg) translateZ(180px) scale(0.1) rotate(0deg); }
            10% { opacity: 0.6; transform: rotateY(-90deg) translateZ(210px) scale(0.7) rotate(-8deg); }
            30% { opacity: 0.3; transform: rotateY(-90deg) translateZ(270px) scale(1.0) rotate(-20deg); }
            60% { opacity: 0.1; transform: rotateY(-90deg) translateZ(360px) scale(1.5) rotate(-35deg); }
            100% { opacity: 0; transform: rotateY(-90deg) translateZ(480px) scale(2.2) rotate(-50deg); }
          }

          @keyframes particleEmit5 {
            0% { opacity: 0; transform: rotateX(-90deg) translateZ(180px) scale(0.1) rotate(0deg); }
            10% { opacity: 0.6; transform: rotateX(-90deg) translateZ(210px) scale(0.7) rotate(12deg); }
            30% { opacity: 0.3; transform: rotateX(-90deg) translateZ(270px) scale(1.0) rotate(25deg); }
            60% { opacity: 0.1; transform: rotateX(-90deg) translateZ(360px) scale(1.5) rotate(40deg); }
            100% { opacity: 0; transform: rotateX(-90deg) translateZ(480px) scale(2.2) rotate(55deg); }
          }

          @keyframes particleEmit6 {
            0% { opacity: 0; transform: translateZ(-180px) scale(0.1) rotate(0deg); }
            10% { opacity: 0.6; transform: translateZ(-210px) scale(0.7) rotate(-12deg); }
            30% { opacity: 0.3; transform: translateZ(-270px) scale(1.0) rotate(-25deg); }
            60% { opacity: 0.1; transform: translateZ(-360px) scale(1.5) rotate(-40deg); }
            100% { opacity: 0; transform: translateZ(-480px) scale(2.2) rotate(-55deg); }
          }
        }
      `}</style>

      <div className="cube-container">
        <div className="cube">
          <div className="cube-face face-front">BYTIVATE</div>
          <div className="cube-face face-back">BYTIVATE</div>
          <div className="cube-face face-right">BYTIVATE</div>
          <div className="cube-face face-left">BYTIVATE</div>
          <div className="cube-face face-top">BYTIVATE</div>
          <div className="cube-face face-bottom">BYTIVATE</div>
          {/* Particle emission system - black dust particles */}
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
      </div>
    </div>
  )
}
