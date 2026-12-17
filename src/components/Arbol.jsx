
import { useState } from "react";

export default function Arbol() {
  const [lightsOn, setLightsOn] = useState(true);
  const [snowOn, setSnowOn] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);

  return (
    <div className="christmas-tree">

      {snowOn && (
        <div className="snow">
          ❄　 ❅　 ❄　 ❅　 ❄
        </div>
      )}

      <div className="star">⭐</div>

      <div className="tree">
        <div className="tree-part part-one"></div>
        <div className="tree-part part-two"></div>
        <div className="tree-part part-three"></div>

        <div className={`lights ${lightsOn ? "active" : ""}`}>
          <span>🔴</span>
          <span>🟡</span>
          <span>🔵</span>
          <span>🟠</span>
          <span>🔴</span>
          <span>🟡</span>
          <span>🔵</span>
        </div>
      </div>

      <div className="trunk"></div>

      <div className="controls">
        <button onClick={() => setLightsOn(!lightsOn)}>
          {lightsOn ? "Apagar luces 💡" : "Encender luces ✨"}
        </button>

        <button onClick={() => setSnowOn(!snowOn)}>
          {snowOn ? "Parar nieve ❄" : "Activar nieve ❄"}
        </button>

        <button onClick={() => setGiftOpen(!giftOpen)}>
          🎁 Abrir regalo
        </button>
      </div>

      {giftOpen && (
        <div className="gift-message">
          <h3>¡Feliz Navidad! ❤️</h3>
          <p>
            Que todos tus sueños se hagan realidad.
            ¡Disfruta de estas fiestas!
          </p>
        </div>
      )}

      <style>{`
        .christmas-tree {
          position: relative;
          text-align: center;
          padding: 20px;
        }

        .star {
          font-size: 45px;
          position: relative;
          z-index: 2;
          animation: glow 1.5s infinite alternate;
        }

        .tree {
          position: relative;
          width: 250px;
          height: 300px;
          margin: auto;
        }

        .tree-part {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: solid transparent;
          border-right: solid transparent;
          border-bottom: solid #176b43;
        }

        .part-one {
          top: 0;
          border-left-width: 70px;
          border-right-width: 70px;
          border-bottom-width: 110px;
        }

        .part-two {
          top: 65px;
          border-left-width: 100px;
          border-right-width: 100px;
          border-bottom-width: 125px;
        }

        .part-three {
          top: 140px;
          border-left-width: 125px;
          border-right-width: 125px;
          border-bottom-width: 140px;
        }

        .trunk {
          width: 45px;
          height: 45px;
          background: #75452b;
          margin: auto;
        }

        .lights {
          position: absolute;
          top: 60px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          width: 180px;
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 22px;
          opacity: 0.35;
        }

        .lights.active {
          opacity: 1;
          filter: drop-shadow(0 0 8px #ffdf73);
        }

        .controls {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 25px;
        }

        .controls button {
          border: 1px solid #d5b76a;
          background: #b52e35;
          color: white;
          padding: 12px;
          border-radius: 25px;
          cursor: pointer;
          font-weight: bold;
          transition: 0.3s;
        }

        .controls button:hover {
          background: #d5a33b;
          transform: scale(1.04);
        }

        .gift-message {
          color: #e8c878;
          background: #12362b;
          padding: 15px;
          margin-top: 15px;
          border-radius: 12px;
        }

        .snow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          color: white;
          font-size: 25px;
          animation: snowfall 3s linear infinite;
          pointer-events: none;
        }

        @keyframes glow {
          from { filter: drop-shadow(0 0 3px gold); }
          to { filter: drop-shadow(0 0 18px gold); }
        }

        @keyframes snowfall {
          from { transform: translateY(-20px); }
          to { transform: translateY(320px); }
        }
      `}</style>
    </div>
  );
}
