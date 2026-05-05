# Lyrai - Ambient Wellness Interface

Lyrai è un'interfaccia ambientale rivoluzionaria per Windows che aiuta a monitorare il benessere e il workflow senza interruzioni. Appare come uno "squircle" fluido nell'angolo dello schermo che pulsa dolcemente e fornisce promemori di benessere gentili.

## 🌟 Caratteristiche Principali

### Design Ambientale
- **Squircle con angoli morbidi**: Forma moderna con angoli molto smooth (stile iOS/macOS)
- **Glassmorphism estremo**: Effetto di sfocatura dello sfondo con bordi sottili e luminosi
- **Animazioni liquide**: Transizioni estremamente fluide tra gli stati
- **Posizionamento intelligente**: Appare nell'angolo dello schermo senza intralciare

### Monitoraggio Empatico
- **Rilevamento attività**: Monitora mouse e tastiera in background
- **Promemori intelligenti**: Dopo 30 minuti di lavoro, suggerisce pause per il benessere
- **Interazioni fluide**: Espansione liquida al passaggio del mouse
- **Feedback visivo**: Indicatori colorati per diversi tipi di attività

### Performance Ottimizzata
- **Basso consumo**: < 1% CPU, < 50MB RAM
- **Rendering efficiente**: 60fps con animazioni ottimizzate
- **Adattamento dinamico**: Si adatta alle risorse hardware disponibili

## 🚀 Installazione

### Prerequisiti
- Node.js 16+ 
- Windows 10/11

### Installazione Rapida
```bash
# Clona il repository
git clone https://github.com/your-username/lyrai.git
cd lyrai

# Installa le dipendenze
npm install

# Avvia l'applicazione
npm start
```

### Sviluppo
```bash
# Modalità sviluppo con DevTools
npm run dev

# Build per distribuzione
npm run build
```

## 🎯 Utilizzo

### Interazioni Base
- **Hover**: Passa il mouse sopra Lyrai per espanderlo fluidamente
- **Click**: Clicca per espandere/contrarre manualmente
- **Promemori automatici**: Dopo 30 minuti di attività, Lyrai si espanderà con un messaggio

### Messaggi di Benessere
Lyrai mostra messaggi gentili come:
- "Hai bevuto acqua negli ultimi 30 minuti?"
- "Tempo di stretching per spalle e collo"
- "Ricorda di fare una pausa per gli occhi"
- "Fai un respiro profondo e rilassa le spalle"

## 🎨 Personalizzazione

### Configurazione
Modifica `config/settings.json` per personalizzare:
- Posizione della finestra
- Intervallo dei promemori
- Messaggi personalizzati
- Colori e animazioni

### Temi e Aspetto
- Glassmorphism automatico con blur dello sfondo
- Angoli dinamici che rispondono al mouse
- Effetto glow che si adatta all'interazione

## 🏗️ Architettura Tecnica

### Framework
- **Electron.js**: Applicazione desktop cross-platform
- **HTML/CSS/JavaScript**: Interfaccia nativa web
- **Node.js**: Sistema di monitoraggio input

### Struttura File
```
lyrai/
├── main.js              # Processo principale Electron
├── preload.js           # Bridge di sicurezza
├── src/
│   ├── index.html       # Interfaccia principale
│   ├── styles.css       # Stili glassmorphism
│   ├── renderer.js      # Logica renderer
│   └── components/
│       ├── squircle.js  # Componente forma liquida
│       └── monitor.js   # Monitoraggio attività
├── config/
│   └── settings.json    # Configurazione app
└── package.json         # Dipendenze e script
```

## ⚡ Performance

### Ottimizzazioni
- Animazioni con `requestAnimationFrame`
- Event throttling per ridurre il carico CPU
- Memory management efficiente
- Rendering GPU-accelerato

### Requisiti Minimi
- **CPU**: 1GHz single-core
- **RAM**: 2GB disponibili
- **OS**: Windows 10 1903+
- **Storage**: 50MB

## 🔧 Troubleshooting

### Problemi Comuni
**Lyrai non si avvia:**
```bash
# Controlla Node.js versione
node --version  # Dovrebbe essere 16+

# Reinstalla dipendenze
npm install --force
```

**Performance lenta:**
- Chiudi altre app in background
- Verifica aggiornamenti Windows
- Riavvia Lyrai occasionalmente

**Finestra non visibile:**
- Controlla posizione in `config/settings.json`
- Prova posizione diversa (top-left, bottom-right)

## 🤝 Contributi

Contributi benvenuti! 
1. Fork del progetto
2. Branch per la feature (`git checkout -b feature/amazing-feature`)
3. Commit (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing-feature`)
5. Pull Request

## 📄 Licenza

MIT License - vedi `LICENSE` file per dettagli.

## 🌈 Visione

Lyrai mira a trasformare il modo in cui interagiamo con la tecnologia sul posto di lavoro, rendendo il benessere un'esperienza naturale e non un compito. L'obiettivo è creare un'interfaccia che sembri una parte viva del sistema operativo, non un'app esterna.

---

**Made with ❤️ per il benessere digitale**
