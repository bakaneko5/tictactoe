import { useState } from 'react';

// --- BAGIAN 1: Komponen Kotak (YANG SUDAH DIPERBAIKI WARNANYA) ---
function Kotak({ nilai, onKotakKlik }) {
  // Tentukan warna berdasarkan nilainya ('X' atau 'O')
  // '#e74c3c' adalah warna Merah untuk 'X'
  // '#3498db' adalah warna Biru untuk 'O'
  const warnaTeks = nilai === 'X' ? '#e74c3c' : nilai === 'O' ? '#3498db' : 'black';

  return (
    <button
      style={{
        width: '80px',
        height: '80px',
        fontSize: '36px',
        fontWeight: 'bold',
        cursor: 'pointer',
        backgroundColor: '#fff', // Latar belakang kotak tetap putih
        border: '2px solid #333',
        color: warnaTeks, // <--- INI PERBAIKANNYA: Kasih warna spesifik ke tulisan
      }}
      onClick={onKotakKlik}
    >
      {nilai}
    </button>
  );
}

// --- BAGIAN 2: Komponen Utama (Papan Permainan) ---
export default function Papan() {
  const [kotak, setKotak] = useState(Array(9).fill(null));
  const [giliranX, setGiliranX] = useState(true);

  function handleKlik(i) {
    if (kotak[i] || hitungPemenang(kotak)) {
      return;
    }
    const kotakBaru = kotak.slice();
    if (giliranX) {
      kotakBaru[i] = 'X';
    } else {
      kotakBaru[i] = 'O';
    }
    setKotak(kotakBaru);
    setGiliranX(!giliranX);
  }

  const pemenang = hitungPemenang(kotak);
  let status;
  if (pemenang) {
    status = 'Pemenang: ' + pemenang + ' 🎉';
  } else if (!kotak.includes(null)) {
    status = 'Yahh, Seri! 🤝';
  } else {
    status = 'Giliran Pemain: ' + (giliranX ? 'X' : 'O');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Game Tic-Tac-Toe</h1>
      
      {/* Warna teks status disesuaikan berdasarkan pemenangnya */}
      <div style={{
        marginBottom: '20px',
        fontSize: '24px',
        fontWeight: 'bold',
        color: pemenang === 'X' ? '#e74c3c' : pemenang === 'O' ? '#3498db' : 'black'
      }}>
        {status}
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 80px)',
        gap: '5px',
        backgroundColor: '#333',
        padding: '5px',
        borderRadius: '5px'
      }}>
        <Kotak nilai={kotak[0]} onKotakKlik={() => handleKlik(0)} />
        <Kotak nilai={kotak[1]} onKotakKlik={() => handleKlik(1)} />
        <Kotak nilai={kotak[2]} onKotakKlik={() => handleKlik(2)} />
        <Kotak nilai={kotak[3]} onKotakKlik={() => handleKlik(3)} />
        <Kotak nilai={kotak[4]} onKotakKlik={() => handleKlik(4)} />
        <Kotak nilai={kotak[5]} onKotakKlik={() => handleKlik(5)} />
        <Kotak nilai={kotak[6]} onKotakKlik={() => handleKlik(6)} />
        <Kotak nilai={kotak[7]} onKotakKlik={() => handleKlik(7)} />
        <Kotak nilai={kotak[8]} onKotakKlik={() => handleKlik(8)} />
      </div>

      <button 
        onClick={() => { setKotak(Array(9).fill(null)); setGiliranX(true); }}
        style={{
          marginTop: '30px',
          padding: '10px 20px',
          fontSize: '18px',
          cursor: 'pointer',
          borderRadius: '8px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none'
        }}
      >
        Mulai Ulang Game
      </button>
    </div>
  );
}

function hitungPemenang(kotak) {
  const garisMenang = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
  ];
  for (let i = 0; i < garisMenang.length; i++) {
    const [a, b, c] = garisMenang[i];
    if (kotak[a] && kotak[a] === kotak[b] && kotak[a] === kotak[c]) {
      return kotak[a];
    }
  }
  return null;
}