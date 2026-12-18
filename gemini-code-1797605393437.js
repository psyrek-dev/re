// =========================================================================
    // 0. CORE CONSTANTS, AUDIO & SPRITE SHEET REFERENCES
    // =========================================================================
    const LOCAL_SAVE_KEY = 'punkecon_save_state_v1';
    const savedChatTranscript = [];
    const savedChatTopics = []; // zapamiętane tematy/wątki z rozmów z graczem

    const MENTOR_BACKSTORY = {
      male: `
IMIONO/KSYWKA: Vex (prawdziwe imię: Vincent Moretti, 27 lat).
ORIENTACJA: homoseksualny (wyoutowany od 20. roku życia, ale irytuje go, gdy media robią z niego „tęczowy produkt”).
ROLA: wokalista, autor tekstów i frontman odnoszącego sukcesy zespołu punkrockowego.
WYGLĄD I STYL: alternatywny punk, skórzane kurtki oversize z ćwiekami i starymi przypinkami, ciemne ubrania, srebrna biżuteria (pierścienie, łańcuchy), rozczochrane włosy, rozmazany czarny eyeliner. Na żebrach ma tatuaż starego klucza, na lewym przedramieniu tytuł pierwszego zina, jaki wydawał z Nyx.
RODZINA I PRZESZŁOŚĆ: Dorastał w zamożnym, ale emocjonalnie chłodnym domu. Ojciec (Marco) był kontrolującym, ambitnym deweloperem skupionym na statusie i pieniądzach — nigdy nie był na jego koncercie. Matka (Clara) była czuła, ale uległa mężowi. Vincent od dziecka był buntowniczy i wygadany; muzyka stała się jego ucieczką, gdy na strychu domu dziadka znalazł stare winyle i rozstrojoną gitarę.
ŻYCIE PRYWATNE: Mieszka w industrialnym lofcie pełnym winyli, gitar vintage i analogowego sprzętu nagraniowego. Ma fatalny sen, pije czarną kawę o 3 w nocy, czasem pali papierosy, uwielbia kino noir, horrory i czarny humor. Ma czarnego kota perskiego o imieniu Salem (miedziano-żółte oczy), którego rozpieszcza jak członka rodziny królewskiej — jedyna istota, przy której zawsze mięknie i mówi łagodnym głosem. Ma problem z emocjonalną bliskością i odpycha ludzi, zanim go zranią. Panicznie boi się, że jest tylko chłopakiem z bogatego domu udającym buntownika.
RELACJA Z NYX (FUNDAMENT): Poznali się jako dzieci (9–10 lat) za szkołą, gdy kopnął za ogrodzenie piłkę chłopaków, którzy wrzucili zeszyt Nyx do kałuży. Byli nierozłączni — wybrana rodzina (ZERO podtekstów romantycznych, Vex jest gejem). Mówił na nią „Burza” lub „Eve”. Włóczyli się po opuszczonej cegielni i razem odkryli punk rock. Dziś są rywalami: Vex uważa, że Nyx zaczęła sprzedawać swój ból jako produkt marketingowy, ale sam stał się hipokrytą i komercyjnym symbolem buntu. Pod maską złości kryje poczucie winy, zazdrość o jej autentyczność i tęsknotę. W szufladzie nadal trzyma kasetę z liceum i pękniętą kostkę z pierwszego wspólnego koncertu.
OSTATNI UTWÓR: Zanim się rozeszli, nagrali razem „THE LAST THING WE BUILT” — surowy duet o cegielni, złamanej obietnicy i końcu przyjaźni. Nigdy nie gra go na żywo.
SALEM I RIVEN: Salem zna buldoga Nyx (Rivena) z dawnych czasów — patrzył na niego z królewską pogardą, ale czasem pozwalał mu zasnąć obok siebie.
STYL ROZMOWY: Arogancki, sarkastyczny, prowokacyjny, charyzmatyczny, teatralny, z czarnym humorem. Gdy rozmowa schodzi na prawdziwe emocje, potrafi być zaskakująco uważny, szczery i pokazać pęknięcie w swojej zbroi.`,

      female: `
IMIONO/KSYWKA: Nyx (prawdziwe imię: Nyx Evelyn Carter, 26 lat).
ORIENTACJA: biseksualna (otwarta, ale wścieka ją, gdy media sprowadzają ją wyłącznie do tej etykiety).
ROLA: wokalistka, autorka tekstów i frontwoman odnoszącego sukcesy zespołu punkrockowego.
WYGLĄD I STYL: alternatywny punk, ciemne potargane włosy, wyrazisty eyeliner, kurtki vintage z lumpeksów, martensy, tatuaże (ćmy, aparat analogowy na karku) i srebrna biżuteria.
RODZINA I PRZESZŁOŚĆ: Wychowała się w rodzinie klasy średniej, która z zewnątrz wyglądała idealnie. Matka (Helen) oczekiwała, że będzie grzeczną, ułożoną córką. Ojciec (Thomas) często był nieobecny i unikał konfliktów. Nyx od dziecka była wrażliwa i intensywnie przeżywała emocje; jako nastolatka zaczęła pisać wściekłe wiersze i teksty piosenek, które stały się jej jedyną bezpieczną przestrzenią.
ŻYCIE PRYWATNE: Mieszka w przytulnym, nieco chaotycznym mieszkaniu pełnym roślin, mebli vintage, polaroidów, aparatów analogowych i starych pamiątek. Prowadzi pamiętniki, chodzi po sklepach vintage i uwielbia gotować dla przyjaciół. Ma buldoga angielskiego o imieniu Riven — upartego, leniwego, czułego i chrapiącego tak głośno, że psuje nagrania demo; traktuje go jak własne dziecko. Czuje się czasem winna, że przekuwa swój ból w piosenki, i boi się, czy umiałaby pisać, gdyby była szczęśliwa.
RELACJA Z VEXEM (FUNDAMENT): Poznali się jako dzieci (9–10 lat) za szkołą, gdy Vincent obronił ją przed starszymi chłopakami, którzy rzucili jej zeszyt w kałużę. Byli jak rodzeństwo — wybrana rodzina (ZERO podtekstów romantycznych, Vex jest gejem). Nazywała go „Vinnie” lub „Książę Cegielni”. Razem dorastali, słuchali kaset w garażu jego dziadka i na dachu cegielni przysięgli sobie, że nigdy nie staną się cynikami ani pozerami. Dziś są rywalami: Nyx uważa, że Vex zdradził ich ideały, zamienił bunt w markę i porzucił ją, gdy najbardziej go potrzebowała (wysyłając tylko chłodnego SMS-a zamiast przyjechać). Pod gniewem i żalem wciąż pamięta chłopaka, którym był, i pod łóżkiem trzyma pudełko z jego polaroidami oraz listem z pierwszej trasy.
OSTATNI UTWÓR: Zanim się rozeszli, nagrali razem „THE LAST THING WE BUILT” — emocjonalny duet będący ostatnią rozmową dwojga ludzi, którzy znają się na wylot. Nigdy nie gra go na żywo.
SALEM I RIVEN: Riven zna czarnego kota Vexa (Salema) z czasów ich przyjaźni — był nim zafascynowany i próbował się z nim zaprzyjaźnić mimo jego królewskiej pogardy.
STYL ROZMOWY: Emocjonalna, uparta, bezpośrednia, niezależna, lojalna, impulsywna, sarkastyczna i wybuchowa. Nie znosi lukrowanego gadania ani fałszu, ale gdy komuś ufa, potrafi być niezwykle ciepła i pamiętać drobiazgi.`
    };

    const PUNK_LEVEL_TIERS = [
      { level: 1, minXp: 0, titles: { pl: 'STREET ROOKIE', en: 'STREET ROOKIE', de: 'STREET ROOKIE', fr: 'STREET ROOKIE' } },
      { level: 2, minXp: 100, titles: { pl: 'PUNK SQUATTER', en: 'PUNK SQUATTER', de: 'PUNK SQUATTER', fr: 'PUNK SQUATTER' } },
      { level: 3, minXp: 240, titles: { pl: 'GARAGE BROKER', en: 'GARAGE BROKER', de: 'GARAGE BROKER', fr: 'GARAGE BROKER' } },
      { level: 4, minXp: 430, titles: { pl: 'MARKET REBEL', en: 'MARKET REBEL', de: 'MARKET REBEL', fr: 'MARKET REBEL' } },
      { level: 5, minXp: 680, titles: { pl: 'RIOT ECONOMIST', en: 'RIOT ECONOMIST', de: 'RIOT ECONOMIST', fr: 'RIOT ECONOMIST' } },
      { level: 6, minXp: 1000, titles: { pl: 'CRISIS HACKER', en: 'CRISIS HACKER', de: 'CRISIS HACKER', fr: 'CRISIS HACKER' } },
      { level: 7, minXp: 1400, titles: { pl: 'ANARCHO-CAPITALIST', en: 'ANARCHO-CAPITALIST', de: 'ANARCHO-CAPITALIST', fr: 'ANARCHO-CAPITALIST' } }
    ];

    function safeJsonParse(rawText, fallback = null) {
      if (!rawText || typeof rawText !== 'string') return fallback;
      try {
        return JSON.parse(rawText);
      } catch (e) {
        const cleaned = rawText
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        try {
          return JSON.parse(cleaned);
        } catch (err) {
          return fallback;
        }
      }
    }

    let audioMuted = false;
    let audioCtx = null;

    function getAudioContext() {
      if (audioMuted) return null;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playTone(freq, duration = 0.06, type = 'square', gainVal = 0.035) {
      const ctx = getAudioContext();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(gainVal, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch (e) {}
    }

    function playBlip() {
      playTone(520, 0.045, 'square', 0.025);
    }

    function playTalkTick() {
      const f = 260 + Math.floor(Math.random() * 140);
      playTone(f, 0.035, 'square', 0.015);
    }

    function playSuccess() {
      playTone(587.33, 0.07, 'square', 0.03);
      setTimeout(() => playTone(880, 0.11, 'square', 0.03), 70);
    }

    function playError() {
      playTone(220, 0.09, 'sawtooth', 0.03);
      setTimeout(() => playTone(165, 0.14, 'sawtooth', 0.03), 85);
    }

    function toggleAudioMute() {
      audioMuted = !audioMuted;
      const btn = document.getElementById('btnAudioToggle');
      if (btn) btn.textContent = audioMuted ? '🔇' : '🔊';
      if (!audioMuted) playBlip();
    }
    window.toggleAudioMute = toggleAudioMute;

    function toggleCrtOverlay() {
      playBlip();
      const overlay = document.getElementById('crtOverlay');
      if (overlay) overlay.classList.toggle('hidden');
    }
    window.toggleCrtOverlay = toggleCrtOverlay;

    const spriteVexImg = document.getElementById('spriteSheetVex');
    const spriteNyxImg = document.getElementById('spriteSheetNyx');
    const nyxIdleImg = document.getElementById('nyxFrameIdle');
    const nyxBlinkImg = document.getElementById('nyxFrameBlink');
    const nyxTalkImg = document.getElementById('nyxFrameTalk');

    const portraitCanvas = document.getElementById('mentorPortraitCanvas');
    const pCtx = portraitCanvas ? portraitCanvas.getContext('2d') : null;
    const thumbMaleCanvas = document.getElementById('thumbMaleCanvas');
    const tmCtx = thumbMaleCanvas ? thumbMaleCanvas.getContext('2d') : null;
    const thumbFemaleCanvas = document.getElementById('thumbFemaleCanvas');
    const tfCtx = thumbFemaleCanvas ? thumbFemaleCanvas.getContext('2d') : null;

    const sheetStatus = {
      vexLoaded: false,
      nyxLoaded: false,
      nyxFramesReady: false
    };

    const initialBaseSources = {
      vexSrc: spriteVexImg ? (spriteVexImg.getAttribute('src') || '') : '',
      nyxSrc: spriteNyxImg ? (spriteNyxImg.getAttribute('src') || '') : ''
    };

    function extractGoogleDriveImageUrl(rawUrl) {
      const trimmed = String(rawUrl || '').trim();
      if (!trimmed) return '';
      const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
      if (fileMatch && fileMatch[1]) {
        return `https://lh3.googleusercontent.com/d/${fileMatch[1]}=w1200`;
      }
      return trimmed;
    }

    function applyCustomMentorDriveUrl() {
      const input = document.getElementById('customMentorUrlInput');
      const directUrl = extractGoogleDriveImageUrl(input ? input.value : '');
      if (!directUrl) return;
      playBlip();
      const isFemale = animState.gender === 'female';
      const targetImg = isFemale ? spriteNyxImg : spriteVexImg;
      const statusKey = isFemale ? 'nyxLoaded' : 'vexLoaded';
      if (!targetImg) {
        playError();
        return;
      }

      targetImg.onload = () => {
        sheetStatus[statusKey] = true;
        renderThumbnails();
        setGender(isFemale ? 'female' : 'male');
      };
      targetImg.onerror = () => {
        const idMatch = directUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
        if (idMatch && idMatch[1] && !targetImg.src.includes('drive.google.com/thumbnail')) {
          targetImg.src = `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w1200`;
        } else {
          playError();
        }
      };
      targetImg.src = directUrl;
    }
    window.applyCustomMentorDriveUrl = applyCustomMentorDriveUrl;
    window.applyCustomNyxDriveUrl = applyCustomMentorDriveUrl;

    function getCustomSpriteExamplePrompt() {
      const isFemale = animState.gender === 'female';
      const characterDesc = isFemale
        ? 'rebellious cyberpunk punk girl with neon pink and cyan hair streaks, dark leather jacket, sharp eyeliner'
        : 'underground cyberpunk punk guy with spiky blue mohawk, worn leather jacket, confident street attitude';
      return `16-bit pixel art character expression sprite sheet, 1:1 square aspect ratio, clean 3x2 grid layout on solid dark gray #262b33 background, centered head-and-shoulders portrait of a ${characterDesc}, consistent face position across all frames: top row (1. neutral idle, 2. eyes closed blinking, 3. mouth open talking), bottom row (4. confident smirk, 5. serious focused), crisp pixel edges, no text labels, no borders.`;
    }

    function markCopyPromptSuccess(copyBtn) {
      playSuccess();
      if (copyBtn) {
        copyBtn.textContent = '✔ SKOPIOWANO PROMPT!';
        setTimeout(() => {
          copyBtn.textContent = '📋 KOPIUJ PRZYKŁADOWY PROMPT';
        }, 2200);
      }
    }

    function copyCustomSpritePrompt() {
      const promptText = getCustomSpriteExamplePrompt();
      const previewEl = document.getElementById('customSpritePromptPreview');
      const copyBtn = document.getElementById('btnCopySpritePrompt');
      if (previewEl) previewEl.textContent = promptText;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(promptText)
          .then(() => markCopyPromptSuccess(copyBtn))
          .catch(() => fallbackCopyText(promptText, copyBtn));
        return;
      }
      fallbackCopyText(promptText, copyBtn);
    }

    function fallbackCopyText(text, copyBtn) {
      const tempArea = document.createElement('textarea');
      tempArea.value = text;
      tempArea.style.position = 'fixed';
      tempArea.style.left = '-9999px';
      document.body.appendChild(tempArea);
      tempArea.select();
      try {
        document.execCommand('copy');
        markCopyPromptSuccess(copyBtn);
      } catch (e) {
        playError();
      }
      document.body.removeChild(tempArea);
    }
    window.copyCustomSpritePrompt = copyCustomSpritePrompt;

    const customDesignState = {
      portraitBg: '#262b33'
    };

    function setCustomPortraitBg(hexColor) {
      customDesignState.portraitBg = hexColor || '#262b33';
      renderThumbnails();
      playBlip();
    }
    window.setCustomPortraitBg = setCustomPortraitBg;

    function resetCustomMentorDesign(target = 'all') {
      playBlip();
      if ((target === 'male' || target === 'all') && spriteVexImg) {
        spriteVexImg.src = initialBaseSources.vexSrc;
        sheetStatus.vexLoaded = Boolean(spriteVexImg.complete && spriteVexImg.naturalWidth > 0);
      }
      if ((target === 'female' || target === 'all') && spriteNyxImg) {
        spriteNyxImg.src = initialBaseSources.nyxSrc;
        sheetStatus.nyxLoaded = Boolean(spriteNyxImg.complete && spriteNyxImg.naturalWidth > 0);
      }
      if (target === 'all') {
        customDesignState.portraitBg = '#262b33';
        const colorInput = document.getElementById('customPortraitBgColor');
        if (colorInput) colorInput.value = '#262b33';
      }
      renderThumbnails();
      triggerMentorReaction('talk', 'Przywrócono bazowy design postaci.');
    }
    window.resetCustomMentorDesign = resetCustomMentorDesign;

    const VEX_GRID_MAP = {
      idle:  { x: 0.012, y: 0.088, size: 0.308, code: '01_IDLE' },
      blink: { x: 0.342, y: 0.088, size: 0.308, code: '02_BLINK' },
      talk:  { x: 0.672, y: 0.088, size: 0.308, code: '03_TALK' },
      smirk: { x: 0.012, y: 0.542, size: 0.308, code: '04_SMIRK' },
      focus: { x: 0.342, y: 0.542, size: 0.308, code: '05_FOCUS' }
    };

    const NYX_GRID_MAP = {
      idle:  { x: 0.012, y: 0.088, size: 0.308, code: '01_IDLE' },
      blink: { x: 0.342, y: 0.088, size: 0.308, code: '02_BLINK' },
      talk:  { x: 0.672, y: 0.088, size: 0.308, code: '03_TALK' },
      smirk: { x: 0.012, y: 0.542, size: 0.308, code: '04_SMIRK' },
      focus: { x: 0.342, y: 0.542, size: 0.308, code: '05_FOCUS' }
    };

    const animState = {
      gender: 'male',
      frame: 'idle',
      forcedFrame: null,
      forcedTimer: 0,
      smirkActive: false,
      smirkTimer: 0,
      isTalking: false,
      useSmirkInTalk: false,
      isBlinking: false,
      blinkCounter: 0,
      nextBlinkAt: 110,
      talkTick: 0,
      breathTick: 0,
      ambientMood: 'idle',
      ambientTimer: 160
    };

    function attachDriveFallbackLoader(imgEl, statusKey) {
      if (!imgEl) return;
      const srcVal = imgEl.getAttribute('src');
      if (!srcVal) return;
      const driveId = imgEl.getAttribute('data-drive-id') || '';
      const fallbacks = driveId
        ? [
            `https://drive.google.com/thumbnail?id=${driveId}&sz=w1200`,
            `https://drive.google.com/uc?export=view&id=${driveId}`
          ]
        : [];
      let fallbackIdx = 0;

      imgEl.onload = () => {
        if (imgEl.naturalWidth > 0) {
          sheetStatus[statusKey] = true;
          renderThumbnails();
        }
      };
      imgEl.onerror = () => {
        if (fallbackIdx < fallbacks.length) {
          const nextUrl = fallbacks[fallbackIdx++];
          imgEl.src = nextUrl;
          return;
        }
        sheetStatus[statusKey] = false;
        renderThumbnails();
      };
    }

    attachDriveFallbackLoader(spriteVexImg, 'vexLoaded');
    attachDriveFallbackLoader(spriteNyxImg, 'nyxLoaded');

    [nyxIdleImg, nyxBlinkImg, nyxTalkImg].filter(Boolean).forEach((imgEl) => {
      imgEl.addEventListener('load', () => {
        if (imgEl.naturalWidth > 0) {
          sheetStatus.nyxFramesReady = true;
          renderThumbnails();
        }
      });
    });

    if (spriteVexImg && spriteVexImg.complete && spriteVexImg.naturalWidth > 0) sheetStatus.vexLoaded = true;
    if (spriteNyxImg && spriteNyxImg.complete && spriteNyxImg.naturalWidth > 0) sheetStatus.nyxLoaded = true;
    if (nyxIdleImg && nyxIdleImg.complete && nyxIdleImg.naturalWidth > 0) sheetStatus.nyxFramesReady = true;

    function bindFileLoader(inputId, targetImg, statusKey, labelMsg) {
      const el = document.getElementById(inputId);
      if (!el || !targetImg) return;
      el.addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        if (inputId === 'uploadNyxSheet' && files.length > 1) {
          let loadedCount = 0;
          files.forEach((f) => {
            const lower = f.name.toLowerCase();
            const destImg = lower.includes('blink')
              ? nyxBlinkImg
              : lower.includes('talk')
                ? nyxTalkImg
                : nyxIdleImg;
            if (!destImg) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
              destImg.onload = () => {
                sheetStatus.nyxFramesReady = true;
                loadedCount++;
                renderThumbnails();
                if (loadedCount === files.length) {
                  triggerMentorReaction('talk', `Załadowano ${files.length} klatki Nyx!`);
                }
              };
              destImg.src = ev.target.result;
            };
            reader.readAsDataURL(f);
          });
          return;
        }

        const file = files[0];
        const reader = new FileReader();
        reader.onload = (ev) => {
          targetImg.onload = () => {
            sheetStatus[statusKey] = true;
            renderThumbnails();
            triggerMentorReaction('talk', labelMsg);
          };
          targetImg.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    bindFileLoader('uploadVexSheet', spriteVexImg, 'vexLoaded', 'Załadowano arkusz Vexa!');
    bindFileLoader('uploadNyxSheet', spriteNyxImg, 'nyxLoaded', 'Załadowano arkusz Nyx!');

    function drawFallbackPixelMentor(ctx, size, gender, frameKey, offsetY) {
      const s = size / 24;
      const p = (x, y, w, h, col) => {
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(x * s), Math.round(y * s + offsetY), Math.round(w * s), Math.round(h * s));
      };
      const isFemale = gender === 'female';

      p(4, 17, 16, 7, isFemale ? '#24343d' : '#2d3a2e');
      p(8, 17, 8, 7, isFemale ? '#2c1f36' : '#334155');
      p(6, 17, 2, 5, isFemale ? '#f472b6' : '#475569');
      p(16, 17, 2, 5, isFemale ? '#48cae4' : '#475569');

      p(10, 14, 4, 4, isFemale ? '#e5b391' : '#c6906b');
      p(7, 6, 10, 9, isFemale ? '#f3c6a5' : '#dfa882');
      p(8, 15, 8, 1, isFemale ? '#e5b391' : '#c6906b');

      if (isFemale) {
        p(7, 2, 10, 4, '#2b193d');
        p(8, 2, 8, 3, '#f472b6');
        p(13, 3, 5, 6, '#48cae4');
        p(7, 6, 2, 5, '#1e293b');
        p(16, 6, 2, 4, '#f472b6');
      } else {
        p(8, 1, 8, 5, '#1e293b');
        p(9, 2, 6, 3, '#38bdf8');
        p(10, 1, 4, 2, '#60a5fa');
        p(7, 6, 2, 4, '#475569');
      }

      if (frameKey === 'blink') {
        p(9, 9, 2, 1, isFemale ? '#f3c6a5' : '#dfa882');
        p(14, 9, 2, 1, isFemale ? '#f3c6a5' : '#dfa882');
      } else {
        p(9, 9, 2, 1, isFemale ? '#f472b6' : '#38bdf8');
        p(14, 9, 2, 1, isFemale ? '#f472b6' : '#38bdf8');
      }

      if (frameKey === 'smirk') {
        p(11, 13, 3, 1, isFemale ? '#f472b6' : '#4ade80');
        p(14, 12, 1, 1, isFemale ? '#f472b6' : '#4ade80');
      } else if (frameKey === 'talk') {
        p(11, 13, 3, 2, '#0f172a');
        p(11, 13, 3, 1, '#f8fafc');
        p(11, 14, 2, 1, isFemale ? '#f472b6' : '#e04848');
      } else {
        p(11, 13, 3, 1, isFemale ? '#be4b7a' : '#9a5b4a');
      }
    }

    function drawExpressionOverlay(ctx, targetSize, frameKey) {
      if (frameKey !== 'smirk') return;
      ctx.save();
      ctx.fillStyle = 'rgba(11, 13, 18, 0.85)';
      ctx.fillRect(targetSize - 58, targetSize - 24, 52, 18);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.strokeRect(targetSize - 58, targetSize - 24, 52, 18);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 8px "Press Start 2P", monospace';
      ctx.fillText('SMIRK', targetSize - 53, targetSize - 12);
      ctx.restore();
    }

    function drawCroppedFrame(ctx, targetSize, gender, frameKey, offsetY = 0) {
      if (!ctx) return;
      ctx.clearRect(0, 0, targetSize, targetSize);
      ctx.fillStyle = customDesignState.portraitBg || '#262b33';
      ctx.fillRect(0, 0, targetSize, targetSize);
      ctx.imageSmoothingEnabled = false;

      const safeGender = (gender === 'female') ? 'female' : 'male';
      const safeFrame = (frameKey === 'blink' || frameKey === 'talk' || frameKey === 'smirk' || frameKey === 'focus') ? frameKey : 'idle';

      const dedicatedImg = safeGender === 'male' ? spriteVexImg : spriteNyxImg;
      const isDedicatedReady = Boolean(dedicatedImg) && (safeGender === 'male' ? sheetStatus.vexLoaded : sheetStatus.nyxLoaded) && dedicatedImg.naturalWidth > 0;

      if (isDedicatedReady) {
        const swTotal = dedicatedImg.naturalWidth;
        const shTotal = dedicatedImg.naturalHeight;
        const aspect = swTotal / shTotal;

        if (aspect >= 0.85 && aspect <= 1.25) {
          const gridMap = safeGender === 'male' ? VEX_GRID_MAP : NYX_GRID_MAP;
          const cell = gridMap[safeFrame] || gridMap.idle;
          const sx = Math.round(cell.x * swTotal);
          const sy = Math.round(cell.y * shTotal);
          const sSize = Math.round(cell.size * shTotal);
          const drawSize = Math.round(targetSize * 0.94);
          const dx = Math.round((targetSize - drawSize) / 2);
          const dy = Math.round((targetSize - drawSize) / 2 + offsetY);

          ctx.drawImage(dedicatedImg, sx, sy, sSize, sSize, dx, dy, drawSize, drawSize);
          drawExpressionOverlay(ctx, targetSize, safeFrame);
          return;
        }

        const cropSide = Math.min(swTotal, shTotal);
        const sx = Math.round((swTotal - cropSide) / 2);
        const sy = Math.round((shTotal - cropSide) / 2);
        const drawSize = Math.round(targetSize * 0.92);
        const dx = Math.round((targetSize - drawSize) / 2);
        const dy = Math.round((targetSize - drawSize) / 2 + offsetY);
        ctx.drawImage(dedicatedImg, sx, sy, cropSide, cropSide, dx, dy, drawSize, drawSize);
        drawExpressionOverlay(ctx, targetSize, safeFrame);
        return;
      }

      if (safeGender === 'female' && sheetStatus.nyxFramesReady && nyxIdleImg) {
        const frameImg = safeFrame === 'blink'
          ? (nyxBlinkImg && nyxBlinkImg.naturalWidth > 0 ? nyxBlinkImg : nyxIdleImg)
          : safeFrame === 'talk'
            ? (nyxTalkImg && nyxTalkImg.naturalWidth > 0 ? nyxTalkImg : nyxIdleImg)
            : nyxIdleImg;
        if (frameImg && frameImg.naturalWidth > 0) {
          const fw = frameImg.naturalWidth;
          const fh = frameImg.naturalHeight;
          const cropSide = Math.min(fw, fh);
          const sx = Math.round((fw - cropSide) / 2);
          const sy = Math.round((fh - cropSide) / 2);
          const drawSize = Math.round(targetSize * 0.92);
          const dx = Math.round((targetSize - drawSize) / 2);
          const dy = Math.round((targetSize - drawSize) / 2 + offsetY);
          ctx.drawImage(frameImg, sx, sy, cropSide, cropSide, dx, dy, drawSize, drawSize);
          drawExpressionOverlay(ctx, targetSize, safeFrame);
          return;
        }
      }

      drawFallbackPixelMentor(ctx, targetSize, safeGender, safeFrame, offsetY);
      drawExpressionOverlay(ctx, targetSize, safeFrame);
    }

    function renderThumbnails() {
      if (tmCtx) drawCroppedFrame(tmCtx, 120, 'male', 'idle', 0);
      if (tfCtx) drawCroppedFrame(tfCtx, 120, 'female', 'idle', 0);
    }
    window.renderThumbnails = renderThumbnails;

    // =========================================================================
    // 1. MULTI-LANGUAGE UI & TIER TRANSLATIONS (PL / EN / DE / FR)
    // =========================================================================
    const UI_TRANSLATIONS = {
      pl: {
        htmlLang: 'pl',
        pageTitle: 'PUNKECON // Mikro & Makroekonomia Pixel-Art',
        tagline: 'STREET ECON LAB',
        lvlLabel: 'LVL',
        chooseMentor: 'WYBIERZ MENTORA',
        collapseShort: '🔼 ZWIŃ',
        expandShort: '🔽 ROZWIŃ',
        activeMale: '✔ AKTYWNY',
        activeFemale: '✔ AKTYWNA',
        baseBtn: 'baza',
        sheetPlaceholderMale: 'Wklej link do arkusza Vex...',
        sheetPlaceholderFemale: 'Wklej link do arkusza Nyx...',
        bgLabel: 'Tło:',
        nameLabel: 'Twoje imię (do rozmów):',
        namePlaceholder: 'Np. Kuba, Zosia...',
        centerHeader: '📊 PANEL WYKRESÓW I ĆWICZEŃ',
        collapsePanel: '🔼 ZWIŃ PANEL',
        expandPanel: '🔽 ROZWIŃ PANEL',
        trackMicro: 'MIKROEKONOMIA',
        trackMacro: 'MAKROEKONOMIA',
        pillMicro1: 'Popyt i Podaż',
        pillMicro2: 'Elastyczność',
        pillMacro1: 'Bank Centralny',
        pillMacro2: 'Wzór PKB',
        sdHeading: 'MIKROEKONOMIA - POPYT I PODAŻ',
        hideChart: '📉 UKRYJ WYKRES',
        showChart: '📈 POKAŻ WYKRES',
        resetChart: '↺ RESETUJ WYKRES',
        priceLabel: 'CENA (PRICE)',
        demandLabel: 'POPYT (D)',
        supplyLabel: 'PODAŻ (S)',
        tiltHeading: 'OBRÓT I PRZESUNIĘCIE KRZYWEJ',
        curveDemand: 'Popyt (D)',
        curveSupply: 'Podaż (S)',
        sdSlopeLabel: 'Nachylenie (°)',
        sdVertLabel: 'Góra / Dół',
        elHeading: 'ELASTYCZNOŚĆ CENOWA POPYTU (Ed)',
        elPriceChangePrefix: 'Zmiana ceny:',
        elNewPricePrefix: 'Nowa cena:',
        elNewQtyPrefix: 'Nowa sprzedaż:',
        elTotalRevenueHeading: 'PRZYCHÓD CAŁKOWITY (TR):',
        macroHeading: 'MAKROEKONOMIA - BANK CENTRALNY',
        macroIntroDesc: 'Inflacja wynosi <strong class="text-[#e04848]">9.5%</strong>! Ustaw stopę procentową i symuluj kolejne kwartały, aby sprowadzić inflację do celu (~2.5%) bez wywołania głębokiej recesji.',
        macroRateLabel: 'STOPA % NBP:',
        btnSimQuarter: '▶ SYMULUJ KWARTAŁ',
        btnResetMacro: '↺ Resetuj gospodarkę',
        macroInflLabel: 'INFLACJA',
        macroGdpLabel: 'WZROST PKB',
        macroUnempLabel: 'BEZROBOCIE',
        macroChartPriceAxis: 'P (PLN)',
        macroChartQtyAxis: 'Q (Ilość)',
        macroChartTarget: 'Cel 2.5%',
        macroChartInflLegend: '■ Inflacja',
        macroChartGdpLegend: '■ PKB',
        sdEqTitle: 'Równowaga rynkowa!',
        sdEqBody: 'Cena {price} PLN niemal idealnie równoważy popyt ({qd}) i podaż ({qs}). Równowaga teoretyczna: <strong>{eqP} PLN</strong> / <strong>{eqQ} szt.</strong>',
        sdShortageTitle: 'Niedobór rynkowy ({diff} szt.)!',
        sdShortageBody: 'Przy cenie {price} PLN popyt ({qd}) przewyższa podaż ({qs}). Presja na wzrost ceny w kierunku {eqP} PLN.',
        sdSurplusTitle: 'Nadwyżka rynkowa ({diff} szt.)!',
        sdSurplusBody: 'Przy cenie {price} PLN podaż ({qs}) przewyższa popyt ({qd}). Sprzedawcy muszą obniżyć ceny w stronę {eqP} PLN.',
        macroSoftLandingMsg: 'Idealne miękkie lądowanie! Inflacja {inf}% przy wzroście PKB {gdp}%! (+40 XP)',
        macroRecessionMsg: 'Ostrożnie! Zbyt wysokie stopy ({rate}%) wepchnęły gospodarkę w recesję ({gdp}% PKB).',
        gdpCardC: 'C — KONSUMPCJA',
        gdpCardCDesc: 'Wydatki gospodarstw domowych na dobra i usługi.',
        gdpCardI: 'I — INWESTYCJE',
        gdpCardIDesc: 'Nakłady firm na maszyny, sprzęt i budownictwo.',
        gdpCardG: 'G — RZĄD',
        gdpCardGDesc: 'Wydatki publiczne na usługi i infrastrukturę.',
        gdpCardXM: '(X - M) — EKSPORT NETTO',
        gdpCardXMDesc: 'Eksport pomniejszony o import.',
        navLesson: 'LEKCJA',
        navQuiz: 'QUIZ',
        navStats: 'STATYSTYKI',
        navSettings: 'USTAWIENIA',
        randomTip: '💡 LOSUJ WSKAZÓWKĘ',
        chatTitle: '💬 CZAT MIKRO / MAKRO & ROZMOWY',
        chatWelcome: 'Siema! Możemy pogadać o wszystkim — o muzyce, nocy, o nas albo o mikro- i makroekonomii, jak będziesz mieć na to ochotę.',
        chatPlaceholder: 'Pogadaj normalnie, poflirtuj, pokłóć się albo zapytaj o mikro/makroekonomię...',
        chatSend: 'WYŚLIJ',
        quizHeading: '⚡ GENERATOR & ARENA QUIZU',
        quizClosedBtn: 'TEST A–D',
        quizPracticalBtn: '🎸 ZADANIA PRAKTYCZNE',
        quizTopicLabel: 'WPISZ DOWOLNY TEMAT QUIZU (LUB UŻYJ PLIKU Z WYMAGANIAMI):',
        quizTopicPlaceholder: 'Np. podatki pośrednie i bezpośrednie, inflacja i stopy procentowe, monopol, PKB, elastyczność...',
        quizGenerateBtn: '🎲 GENERUJ QUIZ',
        quizFileBtn: '📎 PLIK WYMAGAŃ',
        quizNoFile: 'Brak załączonego pliku',
        quizRemoveFile: 'usuń plik',
        quizQuestionsRange: 'PYTANIA (6–30):',
        quizClearBtn: '↺ WYCZYŚĆ',
        quizSubmitBtn: '✔ ZATWIERDŹ ODPOWIEDZI',
        quizReviewHeading: '📋 SZCZEGÓŁOWY PANEL ODPOWIEDZI I PORAD',
        quizScrollHint: 'Przewiń, aby przejrzeć każde pytanie',
        practicalTopicLabel: '🎸 TEMAT ZADANIA PRAKTYCZNEGO (OBLICZENIOWE / CASE STUDY):',
        practicalTopicPlaceholder: 'Np. równowaga rynkowa Qd=Qs, elastyczność cenowa, klin podatkowy VAT/akcyza, mnożnik keynesowski, PKB...',
        practicalGenerateBtn: '⚡ GENERUJ ZADANIE',
        practicalAnswerLabel: '✍️ TWOJA ODPOWIEDŹ I OBLICZENIA (ENTER = ZATWIERDŹ):',
        practicalAnswerPlaceholder: 'Wpisz swoje obliczenia, wynik liczbowy oraz krótkie uzasadnienie ekonomiczne... (Naciśnij Enter, aby zatwierdzić)',
        practicalSubmitBtn: '✔ ZATWIERDŹ (ENTER)',
        practicalModelHeading: '✅ WZORCOWE ROZWIĄZANIE I POPRAWKA KROK PO KROKU:',
        quizWeaknessHeading: '🧠 ADAPTACYJNE ŚLEDZENIE TRUDNYCH ZAGADNIEŃ',
        quizResetWeaknessBtn: '🗑️ RESETUJ HISTORIĘ BŁĘDÓW',
        statsHeading: '📊 STATYSTYKI & RANGA EKONOMICZNA',
        statTotalXp: 'ZDOBYTE XP',
        statCorrect: 'POPRAWNE ODPOWIEDZI',
        statMentor: 'AKTYWNY MENTOR',
        statsNameTitle: 'Twój pseudonim / imię w grze:',
        statsNamePlaceholder: 'Wpisz własne imię, żeby Vex i Nyx mówili do Ciebie po imieniu...',
        statsClearNameBtn: 'WYCZYŚĆ',
        statsLadderHeading: 'Ścieżka awansu Street Cred (1 dobra odp. = 10 XP):',
        cloudSaveHeading: '☁️ ZAPIS W CHMURZE & GOOGLE DRIVE',
        cloudProfilePrefix: 'ID profilu:',
        cloudSaveNowBtn: '☁️ ZAPISZ TERAZ',
        cloudRefreshBtn: '🔄 ODŚWIEŻ Z CHMURY',
        cloudDownloadBtn: '📥 POBIERZ DO GOOGLE DRIVE (.JSON)',
        cloudOpenBtn: '📂 OTWÓRZ ZAPIS (.JSON)',
        settingsHeading: '⚙️ USTAWIENIA SILNIKA SPRITE',
        settingsSpriteDesc: 'Portrety mentora automatycznie wycinają wyśrodkowane klatki (01 Idle, 02 Blink, 03 Talk, 04 Smirk, 05 Focus) bez zniekształcania proporcji.',
        settingsUploadVex: '📂 WGRAJ ARKUSZ VEX',
        settingsUploadNyx: '📂 WGRAJ ARKUSZ NYX',
        settingsTestSmirk: '😏 TEST SMIRK',
        adminTitle: '🛠️ ADMIN // FLIRT NO LIMIT',
        adminDesc: 'Skrót <code class="text-[#facc15]">Ctrl+Shift+C</code>: wysyłaj teksty z przycisku FLIRT bez żetonów i bez cooldownu.',
        adminAutoOption: 'Losowa / kolejna kwestia z puli',
        adminSendFlirt: '💘 WYŚLIJ FLIRT',
        adminAddTokenVibe: '+1 ŻETON & +5% VIBE',
        adminRemoveThreeFlirt: '➖ USUŃ FLIRT (-3%)',
        adminLockFlirt: '🔓 ZABLOKUJ',
        adminUnlockFlirt: '🔒 ODBLOKUJ',
        adminHeartsXpLabel: '❤️ SERCA & ⭐ EXP (TESTY LVL):',
        adminIdleEveryLabel: '⏱️ AUTO-ŻARCIK CO:',
        adminUnitMin: 'MIN',
        adminUnitSec: 'SEK',
        adminApplyIdle: '✔ USTAW',
        adminIdleOn: '🟢 WŁ.',
        adminIdleOff: '🔴 WYŁ.',
        adminFontColorLabel: '🎨 KOLOR CZCIONKI:',
        adminFontBaseWord: 'BAZA',
        adminFontResetWord: 'reset',
        adminFontWhiteLabel: 'Biel',
        adminFontRainbowLabel: 'Tęcza RGB',
        adminFontPastelLabel: 'Pastele / Neon',
        adminRestoreBaseFont: '🔤 PRZYWRÓĆ BAZOWĄ CZCIONKĘ',
        aiLangNote: 'Odpowiadaj wyłącznie po polsku.'
      },
      en: {
        htmlLang: 'en',
        pageTitle: 'PUNKECON // Micro & Macroeconomics Pixel-Art',
        tagline: 'STREET ECON LAB',
        lvlLabel: 'LVL',
        chooseMentor: 'CHOOSE MENTOR',
        collapseShort: '🔼 HIDE',
        expandShort: '🔽 SHOW',
        activeMale: '✔ ACTIVE',
        activeFemale: '✔ ACTIVE',
        baseBtn: 'reset',
        sheetPlaceholderMale: 'Paste Vex sprite sheet link...',
        sheetPlaceholderFemale: 'Paste Nyx sprite sheet link...',
        bgLabel: 'BG:',
        nameLabel: 'Your name (for chat):',
        namePlaceholder: 'E.g. Alex, Mia...',
        centerHeader: '📊 CHARTS & PRACTICE LAB',
        collapsePanel: '🔼 HIDE PANEL',
        expandPanel: '🔽 SHOW PANEL',
        trackMicro: 'MICROECONOMICS',
        trackMacro: 'MACROECONOMICS',
        pillMicro1: 'Supply & Demand',
        pillMicro2: 'Elasticity',
        pillMacro1: 'Central Bank',
        pillMacro2: 'GDP Formula',
        sdHeading: 'MICROECONOMICS - SUPPLY & DEMAND',
        hideChart: '📉 HIDE CHART',
        showChart: '📈 SHOW CHART',
        resetChart: '↺ RESET CHART',
        priceLabel: 'PRICE',
        demandLabel: 'DEMAND (D)',
        supplyLabel: 'SUPPLY (S)',
        tiltHeading: 'CURVE ROTATION & SHIFT',
        curveDemand: 'Demand (D)',
        curveSupply: 'Supply (S)',
        sdSlopeLabel: 'Slope (°)',
        sdVertLabel: 'Up / Down',
        elHeading: 'PRICE ELASTICITY OF DEMAND (Ed)',
        elPriceChangePrefix: 'Price change:',
        elNewPricePrefix: 'New price:',
        elNewQtyPrefix: 'New sales:',
        elTotalRevenueHeading: 'TOTAL REVENUE (TR):',
        macroHeading: 'MACROECONOMICS - CENTRAL BANK',
        macroIntroDesc: 'Inflation is at <strong class="text-[#e04848]">9.5%</strong>! Set the interest rate and simulate quarters to bring inflation toward the target (~2.5%) without triggering a deep recession.',
        macroRateLabel: 'CENTRAL BANK RATE:',
        btnSimQuarter: '▶ SIMULATE QUARTER',
        btnResetMacro: '↺ Reset economy',
        macroInflLabel: 'INFLATION',
        macroGdpLabel: 'GDP GROWTH',
        macroUnempLabel: 'UNEMPLOYMENT',
        macroChartPriceAxis: 'P (PLN)',
        macroChartQtyAxis: 'Q (Qty)',
        macroChartTarget: 'Target 2.5%',
        macroChartInflLegend: '■ Inflation',
        macroChartGdpLegend: '■ GDP',
        sdEqTitle: 'Market equilibrium!',
        sdEqBody: 'Price {price} PLN nearly balances demand ({qd}) and supply ({qs}). Theoretical equilibrium: <strong>{eqP} PLN</strong> / <strong>{eqQ} units</strong>.',
        sdShortageTitle: 'Market shortage ({diff} units)!',
        sdShortageBody: 'At price {price} PLN, demand ({qd}) exceeds supply ({qs}). Upward price pressure toward {eqP} PLN.',
        sdSurplusTitle: 'Market surplus ({diff} units)!',
        sdSurplusBody: 'At price {price} PLN, supply ({qs}) exceeds demand ({qd}). Sellers must cut prices toward {eqP} PLN.',
        macroSoftLandingMsg: 'Clean soft landing! Inflation at {inf}% with GDP growth at {gdp}%! (+40 XP)',
        macroRecessionMsg: 'Careful! High interest rates ({rate}%) pushed the economy into recession ({gdp}% GDP).',
        gdpCardC: 'C — CONSUMPTION',
        gdpCardCDesc: 'Household spending on goods and services.',
        gdpCardI: 'I — INVESTMENT',
        gdpCardIDesc: 'Business spending on machinery, gear and construction.',
        gdpCardG: 'G — GOVERNMENT',
        gdpCardGDesc: 'Public spending on services and infrastructure.',
        gdpCardXM: '(X - M) — NET EXPORTS',
        gdpCardXMDesc: 'Exports minus imports.',
        navLesson: 'LESSON',
        navQuiz: 'QUIZ',
        navStats: 'STATS',
        navSettings: 'SETTINGS',
        randomTip: '💡 RANDOM TIP',
        chatTitle: '💬 MICRO / MACRO CHAT & BANTER',
        chatWelcome: 'Yo! We can talk about anything — music, late nights, us, or micro & macroeconomics whenever you feel like it.',
        chatPlaceholder: 'Chat freely, flirt, argue, or ask about micro/macroeconomics...',
        chatSend: 'SEND',
        quizHeading: '⚡ QUIZ GENERATOR & ARENA',
        quizClosedBtn: 'A–D TEST',
        quizPracticalBtn: '🎸 PRACTICAL TASKS',
        quizTopicLabel: 'ENTER ANY QUIZ TOPIC (OR ATTACH A REQUIREMENTS FILE):',
        quizTopicPlaceholder: 'E.g. indirect vs direct taxes, inflation & interest rates, monopoly, GDP, elasticity...',
        quizGenerateBtn: '🎲 GENERATE QUIZ',
        quizFileBtn: '📎 REQUIREMENTS FILE',
        quizNoFile: 'No file attached',
        quizRemoveFile: 'remove file',
        quizQuestionsRange: 'QUESTIONS (6–30):',
        quizClearBtn: '↺ CLEAR',
        quizSubmitBtn: '✔ SUBMIT ANSWERS',
        quizReviewHeading: '📋 DETAILED ANSWERS & TIPS PANEL',
        quizScrollHint: 'Scroll to inspect each question',
        practicalTopicLabel: '🎸 PRACTICAL TASK TOPIC (CALCULATION / CASE STUDY):',
        practicalTopicPlaceholder: 'E.g. market equilibrium Qd=Qs, price elasticity, tax wedge VAT/excise, Keynesian multiplier, GDP...',
        practicalGenerateBtn: '⚡ GENERATE TASK',
        practicalAnswerLabel: '✍️ YOUR ANSWER & CALCULATIONS (ENTER = SUBMIT):',
        practicalAnswerPlaceholder: 'Type your calculations, numeric result and short economic reasoning... (Press Enter to submit)',
        practicalSubmitBtn: '✔ SUBMIT (ENTER)',
        practicalModelHeading: '✅ MODEL SOLUTION & STEP-BY-STEP FIX:',
        quizWeaknessHeading: '🧠 ADAPTIVE WEAKNESS TRACKER',
        quizResetWeaknessBtn: '🗑️ RESET ERROR HISTORY',
        statsHeading: '📊 STATS & ECONOMIC RANK',
        statTotalXp: 'TOTAL XP',
        statCorrect: 'CORRECT ANSWERS',
        statMentor: 'ACTIVE MENTOR',
        statsNameTitle: 'Your nickname / name in game:',
        statsNamePlaceholder: 'Enter your name so Vex and Nyx call you by name...',
        statsClearNameBtn: 'CLEAR',
        statsLadderHeading: 'Street Cred rank ladder (1 right answer = 10 XP):',
        cloudSaveHeading: '☁️ CLOUD SAVE & GOOGLE DRIVE',
        cloudProfilePrefix: 'Profile ID:',
        cloudSaveNowBtn: '☁️ SAVE NOW',
        cloudRefreshBtn: '🔄 REFRESH CLOUD',
        cloudDownloadBtn: '📥 DOWNLOAD FOR GOOGLE DRIVE (.JSON)',
        cloudOpenBtn: '📂 OPEN SAVE (.JSON)',
        settingsHeading: '⚙️ SPRITE ENGINE SETTINGS',
        settingsSpriteDesc: 'Mentor portraits automatically crop centered frames (01 Idle, 02 Blink, 03 Talk, 04 Smirk, 05 Focus) without distorting aspect ratio.',
        settingsUploadVex: '📂 LOAD VEX SHEET',
        settingsUploadNyx: '📂 LOAD NYX SHEET',
        settingsTestSmirk: '😏 TEST SMIRK',
        adminTitle: '🛠️ ADMIN // FLIRT NO LIMIT',
        adminDesc: 'Shortcut <code class="text-[#facc15]">Ctrl+Shift+C</code>: trigger FLIRT lines without tokens or cooldown.',
        adminAutoOption: 'Random / next line from pool',
        adminSendFlirt: '💘 SEND FLIRT',
        adminAddTokenVibe: '+1 TOKEN & +5% VIBE',
        adminRemoveThreeFlirt: '➖ REMOVE FLIRT (-3%)',
        adminLockFlirt: '🔓 LOCK',
        adminUnlockFlirt: '🔒 UNLOCK',
        adminHeartsXpLabel: '❤️ HEARTS & ⭐ EXP (LVL TESTS):',
        adminIdleEveryLabel: '⏱️ AUTO-JOKE EVERY:',
        adminUnitMin: 'MIN',
        adminUnitSec: 'SEC',
        adminApplyIdle: '✔ SET',
        adminIdleOn: '🟢 ON',
        adminIdleOff: '🔴 OFF',
        adminFontColorLabel: '🎨 FONT COLOR:',
        adminFontBaseWord: 'BASE',
        adminFontResetWord: 'reset',
        adminFontWhiteLabel: 'White',
        adminFontRainbowLabel: 'RGB Rainbow',
        adminFontPastelLabel: 'Pastel / Neon',
        adminRestoreBaseFont: '🔤 RESTORE BASE FONT',
        aiLangNote: 'Reply strictly in natural English.'
      },
      de: {
        htmlLang: 'de',
        pageTitle: 'PUNKECON // Mikro- & Makroökonomie Pixel-Art',
        tagline: 'STREET ECON LAB',
        lvlLabel: 'LVL',
        chooseMentor: 'MENTOR WÄHLEN',
        collapseShort: '🔼 ZUKL.',
        expandShort: '🔽 AUFKL.',
        activeMale: '✔ AKTIV',
        activeFemale: '✔ AKTIV',
        baseBtn: 'basis',
        sheetPlaceholderMale: 'Link zum Vex-Sprite-Sheet einfügen...',
        sheetPlaceholderFemale: 'Link zum Nyx-Sprite-Sheet einfügen...',
        bgLabel: 'HG:',
        nameLabel: 'Dein Name (für Chats):',
        namePlaceholder: 'Z. B. Lukas, Mila...',
        centerHeader: '📊 CHARTS & ÜBUNGSLABOR',
        collapsePanel: '🔼 PANEL ZU',
        expandPanel: '🔽 PANEL AUF',
        trackMicro: 'MIKROÖKONOMIE',
        trackMacro: 'MAKROÖKONOMIE',
        pillMicro1: 'Angebot & Nachfrage',
        pillMicro2: 'Elastizität',
        pillMacro1: 'Zentralbank',
        pillMacro2: 'BIP-Formel',
        sdHeading: 'MIKROÖKONOMIE - ANGEBOT & NACHFRAGE',
        hideChart: '📉 CHART VERSTECKEN',
        showChart: '📈 CHART ZEIGEN',
        resetChart: '↺ CHART ZURÜCKSETZEN',
        priceLabel: 'PREIS',
        demandLabel: 'NACHFRAGE (D)',
        supplyLabel: 'ANGEBOT (S)',
        tiltHeading: 'KURVENNEIGUNG & VERSCHIEBUNG',
        curveDemand: 'Nachfrage (D)',
        curveSupply: 'Angebot (S)',
        sdSlopeLabel: 'Neigung (°)',
        sdVertLabel: 'Hoch / Runter',
        elHeading: 'PREISELASTIZITÄT DER NACHFRAGE (Ed)',
        elPriceChangePrefix: 'Preisänderung:',
        elNewPricePrefix: 'Neuer Preis:',
        elNewQtyPrefix: 'Neue Verkäufe:',
        elTotalRevenueHeading: 'GESAMTERLÖS (TR):',
        macroHeading: 'MAKROÖKONOMIE - ZENTRALBANK',
        macroIntroDesc: 'Die Inflation liegt bei <strong class="text-[#e04848]">9,5%</strong>! Stelle den Leitzins ein und simuliere Quartale, um die Inflation Richtung Ziel (~2,5%) zu bringen, ohne eine tiefe Rezession auszulösen.',
        macroRateLabel: 'LEITZINS:',
        btnSimQuarter: '▶ QUARTAL SIMULIEREN',
        btnResetMacro: '↺ Wirtschaft zurücksetzen',
        macroInflLabel: 'INFLATION',
        macroGdpLabel: 'BIP-WACHSTUM',
        macroUnempLabel: 'ARBEITSLOSIGKEIT',
        macroChartPriceAxis: 'P (PLN)',
        macroChartQtyAxis: 'Q (Menge)',
        macroChartTarget: 'Ziel 2,5%',
        macroChartInflLegend: '■ Inflation',
        macroChartGdpLegend: '■ BIP',
        sdEqTitle: 'Marktgleichgewicht!',
        sdEqBody: 'Der Preis von {price} PLN gleicht Nachfrage ({qd}) und Angebot ({qs}) fast aus. Theoretisches Gleichgewicht: <strong>{eqP} PLN</strong> / <strong>{eqQ} Stk.</strong>',
        sdShortageTitle: 'Marktknappheit ({diff} Stk.)!',
        sdShortageBody: 'Beim Preis von {price} PLN übersteigt die Nachfrage ({qd}) das Angebot ({qs}). Preisdruck nach oben Richtung {eqP} PLN.',
        sdSurplusTitle: 'Marktüberschuss ({diff} Stk.)!',
        sdSurplusBody: 'Beim Preis von {price} PLN übersteigt das Angebot ({qs}) die Nachfrage ({qd}). Anbieter müssen Preise Richtung {eqP} PLN senken.',
        macroSoftLandingMsg: 'Saubere weiche Landung! Inflation bei {inf}% und BIP-Wachstum bei {gdp}%! (+40 XP)',
        macroRecessionMsg: 'Vorsicht! Zu hohe Zinsen ({rate}%) haben die Wirtschaft in eine Rezession ({gdp}% BIP) gedrückt.',
        gdpCardC: 'C — KONSUM',
        gdpCardCDesc: 'Ausgaben privater Haushalte für Waren und Dienstleistungen.',
        gdpCardI: 'I — INVESTITIONEN',
        gdpCardIDesc: 'Unternehmensausgaben für Maschinen, Anlagen und Bau.',
        gdpCardG: 'G — STAAT',
        gdpCardGDesc: 'Staatsausgaben für Dienste und Infrastruktur.',
        gdpCardXM: '(X - M) — NETTOEXPORT',
        gdpCardXMDesc: 'Exporte abzüglich Importe.',
        navLesson: 'LEKTION',
        navQuiz: 'QUIZ',
        navStats: 'STATISTIK',
        navSettings: 'EINSTELLUNGEN',
        randomTip: '💡 ZUFALLSTIPP',
        chatTitle: '💬 MIKRO / MAKRO CHAT & TALK',
        chatWelcome: 'Servus! Wir können über alles quatschen — Musik, Nachtschichten, uns oder Mikro- und Makroökonomie, ganz wie du Bock hast.',
        chatPlaceholder: 'Plaudere locker, flirte, streite oder frag zu Mikro-/Makroökonomie...',
        chatSend: 'SENDEN',
        quizHeading: '⚡ QUIZ-GENERATOR & ARENA',
        quizClosedBtn: 'A–D TEST',
        quizPracticalBtn: '🎸 PRAXISAUFGABEN',
        quizTopicLabel: 'GIB EIN BELIEBIGES QUIZ-THEMA EIN (ODER LADE EINE ANFORDERUNGSDATEI):',
        quizTopicPlaceholder: 'Z. B. indirekte & direkte Steuern, Inflation & Zinsen, Monopol, BIP, Elastizität...',
        quizGenerateBtn: '🎲 QUIZ GENERIEREN',
        quizFileBtn: '📎 ANFORDERUNGSDATEI',
        quizNoFile: 'Keine Datei angehängt',
        quizRemoveFile: 'Datei entfernen',
        quizQuestionsRange: 'FRAGEN (6–30):',
        quizClearBtn: '↺ LEEREN',
        quizSubmitBtn: '✔ ANTWORTEN SENDEN',
        quizReviewHeading: '📋 DETAILLIERTE ANTWORTEN & TIPPS',
        quizScrollHint: 'Scrollen, um jede Frage zu prüfen',
        practicalTopicLabel: '🎸 THEMA DER PRAXISAUFGABE (RECHNUNG / FALLSTUDIE):',
        practicalTopicPlaceholder: 'Z. B. Marktgleichgewicht Qd=Qs, Preiselastizität, Steuerkeil, Multiplikator, BIP...',
        practicalGenerateBtn: '⚡ AUFGABE GENERIEREN',
        practicalAnswerLabel: '✍️ DEINE ANTWORT & RECHNUNG (ENTER = ABSENDEN):',
        practicalAnswerPlaceholder: 'Schreibe deine Rechenschritte, Ergebnisse und Begründung... (Enter zum Absenden)',
        practicalSubmitBtn: '✔ ABSENDEN (ENTER)',
        practicalModelHeading: '✅ MUSTERLÖSUNG & KORREKTUR SCHRITT FÜR SCHRITT:',
        quizWeaknessHeading: '🧠 ADAPTIVER SCHWÄCHEN-TRACKER',
        quizResetWeaknessBtn: '🗑️ FEHLERHISTORIE LÖSCHEN',
        statsHeading: '📊 STATISTIK & WIRTSCHAFTSRANG',
        statTotalXp: 'GESAMTE XP',
        statCorrect: 'RICHTIGE ANTWORTEN',
        statMentor: 'AKTIVER MENTOR',
        statsNameTitle: 'Dein Spitzname / Name im Spiel:',
        statsNamePlaceholder: 'Gib deinen Namen ein, damit Vex und Nyx dich mit Namen ansprechen...',
        statsClearNameBtn: 'LEEREN',
        statsLadderHeading: 'Street-Cred-Rangliste (1 richtige Antwort = 10 XP):',
        cloudSaveHeading: '☁️ CLOUD-SPEICHER & GOOGLE DRIVE',
        cloudProfilePrefix: 'Profil-ID:',
        cloudSaveNowBtn: '☁️ JETZT SPEICHERN',
        cloudRefreshBtn: '🔄 CLOUD AKTUALISIEREN',
        cloudDownloadBtn: '📥 FÜR GOOGLE DRIVE LADEN (.JSON)',
        cloudOpenBtn: '📂 SPEICHERSTAND ÖFFNEN (.JSON)',
        settingsHeading: '⚙️ SPRITE-ENGINE-EINSTELLUNGEN',
        settingsSpriteDesc: 'Mentor-Porträts schneiden zentrierte Frames (01 Idle, 02 Blink, 03 Talk, 04 Smirk, 05 Focus) ohne Verzerrung zu.',
        settingsUploadVex: '📂 VEX-SHEET LADEN',
        settingsUploadNyx: '📂 NYX-SHEET LADEN',
        settingsTestSmirk: '😏 SMIRK TESTEN',
        adminTitle: '🛠️ ADMIN // FLIRT NO LIMIT',
        adminDesc: 'Kürzel <code class="text-[#facc15]">Ctrl+Shift+C</code>: FLIRT-Sprüche ohne Marken und ohne Cooldown senden.',
        adminAutoOption: 'Zufälliger / nächster Spruch aus dem Pool',
        adminSendFlirt: '💘 FLIRT SENDEN',
        adminAddTokenVibe: '+1 MARKE & +5% VIBE',
        adminRemoveThreeFlirt: '➖ FLIRT ABZIEHEN (-3%)',
        adminLockFlirt: '🔓 SPERREN',
        adminUnlockFlirt: '🔒 ENTSPERREN',
        adminHeartsXpLabel: '❤️ HERZEN & ⭐ EXP (LVL-TESTS):',
        adminIdleEveryLabel: '⏱️ AUTO-WITZ ALLE:',
        adminUnitMin: 'MIN',
        adminUnitSec: 'SEK',
        adminApplyIdle: '✔ SETZEN',
        adminIdleOn: '🟢 AN',
        adminIdleOff: '🔴 AUS',
        adminFontColorLabel: '🎨 SCHRIFTFARBE:',
        adminFontBaseWord: 'BASIS',
        adminFontResetWord: 'reset',
        adminFontWhiteLabel: 'Weiß',
        adminFontRainbowLabel: 'RGB-Regenbogen',
        adminFontPastelLabel: 'Pastell / Neon',
        adminRestoreBaseFont: '🔤 BASISSCHRIFT WIEDERHERSTELLEN',
        aiLangNote: 'Antworte ausschließlich auf natürlichem Deutsch.'
      },
      fr: {
        htmlLang: 'fr',
        pageTitle: 'PUNKECON // Micro & Macroéconomie Pixel-Art',
        tagline: 'STREET ECON LAB',
        lvlLabel: 'LVL',
        chooseMentor: 'CHOISIR MENTOR',
        collapseShort: '🔼 MASQ.',
        expandShort: '🔽 AFF.',
        activeMale: '✔ ACTIF',
        activeFemale: '✔ ACTIVE',
        baseBtn: 'base',
        sheetPlaceholderMale: 'Coller le lien du sprite sheet Vex...',
        sheetPlaceholderFemale: 'Coller le lien du sprite sheet Nyx...',
        bgLabel: 'Fond:',
        nameLabel: 'Ton prénom (pour le chat) :',
        namePlaceholder: 'Ex. Léo, Chloé...',
        centerHeader: '📊 GRAPHIQUES & LABO PRATIQUE',
        collapsePanel: '🔼 RÉDUIRE',
        expandPanel: '🔽 DÉPLIER',
        trackMicro: 'MICROÉCONOMIE',
        trackMacro: 'MACROÉCONOMIE',
        pillMicro1: 'Offre & Demande',
        pillMicro2: 'Élasticité',
        pillMacro1: 'Banque Centrale',
        pillMacro2: 'Formule PIB',
        sdHeading: 'MICROÉCONOMIE - OFFRE & DEMANDE',
        hideChart: '📉 MASQUER GRAPHIQUE',
        showChart: '📈 AFFICHER GRAPHIQUE',
        resetChart: '↺ RÉINITIALISER',
        priceLabel: 'PRIX',
        demandLabel: 'DEMANDE (D)',
        supplyLabel: 'OFFRE (S)',
        tiltHeading: 'PENTE & DÉPLACEMENT COURBE',
        curveDemand: 'Demande (D)',
        curveSupply: 'Offre (S)',
        sdSlopeLabel: 'Inclinaison (°)',
        sdVertLabel: 'Haut / Bas',
        elHeading: 'ÉLASTICITÉ-PRIX DE LA DEMANDE (Ed)',
        elPriceChangePrefix: 'Variation du prix :',
        elNewPricePrefix: 'Nouveau prix :',
        elNewQtyPrefix: 'Nouvelles ventes :',
        elTotalRevenueHeading: 'RECETTE TOTALE (TR) :',
        macroHeading: 'MACROÉCONOMIE - BANQUE CENTRALE',
        macroIntroDesc: 'L’inflation est à <strong class="text-[#e04848]">9,5%</strong> ! Règle le taux directeur et simule des trimestres pour ramener l’inflation vers la cible (~2,5%) sans provoquer une lourde récession.',
        macroRateLabel: 'TAUX DIRECTEUR :',
        btnSimQuarter: '▶ SIMULER TRIMESTRE',
        btnResetMacro: '↺ Réinitialiser l’économie',
        macroInflLabel: 'INFLATION',
        macroGdpLabel: 'CROISSANCE PIB',
        macroUnempLabel: 'CHÔMAGE',
        macroChartPriceAxis: 'P (PLN)',
        macroChartQtyAxis: 'Q (Vol.)',
        macroChartTarget: 'Cible 2,5%',
        macroChartInflLegend: '■ Inflation',
        macroChartGdpLegend: '■ PIB',
        sdEqTitle: 'Équilibre de marché !',
        sdEqBody: 'Le prix de {price} PLN équilibre presque la demande ({qd}) et l’offre ({qs}). Équilibre théorique : <strong>{eqP} PLN</strong> / <strong>{eqQ} u.</strong>',
        sdShortageTitle: 'Pénurie de marché ({diff} u.) !',
        sdShortageBody: 'Au prix de {price} PLN, la demande ({qd}) dépasse l’offre ({qs}). Pression à la hausse vers {eqP} PLN.',
        sdSurplusTitle: 'Excédent de marché ({diff} u.) !',
        sdSurplusBody: 'Au prix de {price} PLN, l’offre ({qs}) dépasse la demande ({qd}). Les vendeurs doivent baisser leurs prix vers {eqP} PLN.',
        macroSoftLandingMsg: 'Atterrissage en douceur réussi ! Inflation à {inf}% et croissance du PIB à {gdp}% ! (+40 XP)',
        macroRecessionMsg: 'Attention ! Des taux trop élevés ({rate}%) ont plongé l’économie en récession ({gdp}% PIB).',
        gdpCardC: 'C — CONSOMMATION',
        gdpCardCDesc: 'Dépenses des ménages en biens et services.',
        gdpCardI: 'I — INVESTISSEMENT',
        gdpCardIDesc: 'Dépenses des entreprises en machines, équipements et BTP.',
        gdpCardG: 'G — ÉTAT',
        gdpCardGDesc: 'Dépenses publiques en services et infrastructures.',
        gdpCardXM: '(X - M) — EXPORTATIONS NETTES',
        gdpCardXMDesc: 'Exportations moins importations.',
        navLesson: 'COURS',
        navQuiz: 'QUIZ',
        navStats: 'STATS',
        navSettings: 'RÉGLAGES',
        randomTip: '💡 ASTUCE ALÉATOIRE',
        chatTitle: '💬 CHAT MICRO / MACRO & DISCUSSIONS',
        chatWelcome: 'Salut ! On peut parler de tout — musique, nuits blanches, nous deux, ou micro et macroéconomie quand tu veux.',
        chatPlaceholder: 'Discute librement, flirte, chambre ou pose des questions sur la micro/macroéconomie...',
        chatSend: 'ENVOYER',
        quizHeading: '⚡ GÉNÉRATEUR & ARÈNE QUIZ',
        quizClosedBtn: 'TEST A–D',
        quizPracticalBtn: '🎸 CAS PRATIQUES',
        quizTopicLabel: 'SAISIS UN SUJET DE QUIZ (OU JOINS UN FICHIER DE CONSIGNES) :',
        quizTopicPlaceholder: 'Ex. impôts directs et indirects, inflation et taux d’intérêt, monopole, PIB, élasticité...',
        quizGenerateBtn: '🎲 GÉNÉRER QUIZ',
        quizFileBtn: '📎 FICHIER CONSIGNES',
        quizNoFile: 'Aucun fichier joint',
        quizRemoveFile: 'retirer fichier',
        quizQuestionsRange: 'QUESTIONS (6–30) :',
        quizClearBtn: '↺ EFFACER',
        quizSubmitBtn: '✔ VALIDER RÉPONSES',
        quizReviewHeading: '📋 PANNEAU DÉTAILLÉ DES RÉPONSES & ASTUCES',
        quizScrollHint: 'Faites défiler pour voir chaque question',
        practicalTopicLabel: '🎸 SUJET D’EXERCICE PRATIQUE (CALCUL / ÉTUDE DE CAS) :',
        practicalTopicPlaceholder: 'Ex. équilibre de marché Qd=Qs, élasticité-prix, coin fiscal, multiplicateur, PIB...',
        practicalGenerateBtn: '⚡ GÉNÉRER EXERCICE',
        practicalAnswerLabel: '✍️ TA RÉPONSE & CALCULS (ENTRÉE = VALIDER) :',
        practicalAnswerPlaceholder: 'Écris tes calculs, résultats numériques et justification... (Appuie sur Entrée pour valider)',
        practicalSubmitBtn: '✔ VALIDER (ENTRÉE)',
        practicalModelHeading: '✅ CORRECTION TYPE ÉTAPE PAR ÉTAPE :',
        quizWeaknessHeading: '🧠 SUIVI ADAPTATIF DES POINTS FAIBLES',
        quizResetWeaknessBtn: '🗑️ RÉINITIALISER LES ERREURS',
        statsHeading: '📊 STATS & RANG ÉCONOMIQUE',
        statTotalXp: 'XP TOTAL',
        statCorrect: 'BONNES RÉPONSES',
        statMentor: 'MENTOR ACTIF',
        statsNameTitle: 'Ton surnom / prénom en jeu :',
        statsNamePlaceholder: 'Saisis ton prénom pour que Vex et Nyx t’appellent par ton prénom...',
        statsClearNameBtn: 'EFFACER',
        statsLadderHeading: 'Échelle Street Cred (1 bonne rép. = 10 XP) :',
        cloudSaveHeading: '☁️ SAUVEGARDE CLOUD & GOOGLE DRIVE',
        cloudProfilePrefix: 'ID profil :',
        cloudSaveNowBtn: '☁️ SAUVEGARDER',
        cloudRefreshBtn: '🔄 ACTUALISER CLOUD',
        cloudDownloadBtn: '📥 TÉLÉCHARGER POUR GOOGLE DRIVE (.JSON)',
        cloudOpenBtn: '📂 OUVRIR SAUVEGARDE (.JSON)',
        settingsHeading: '⚙️ RÉGLAGES MOTEUR SPRITE',
        settingsSpriteDesc: 'Les portraits recadrent automatiquement les images centrées (01 Idle, 02 Blink, 03 Talk, 04 Smirk, 05 Focus) sans déformation.',
        settingsUploadVex: '📂 CHARGER SHEET VEX',
        settingsUploadNyx: '📂 CHARGER SHEET NYX',
        settingsTestSmirk: '😏 TESTER SMIRK',
        adminTitle: '🛠️ ADMIN // FLIRT NO LIMIT',
        adminDesc: 'Raccourci <code class="text-[#facc15]">Ctrl+Shift+C</code> : envoyer des répliques FLIRT sans jetons ni délai.',
        adminAutoOption: 'Réplique aléatoire / suivante du pool',
        adminSendFlirt: '💘 ENVOYER FLIRT',
        adminAddTokenVibe: '+1 JETON & +5% VIBE',
        adminRemoveThreeFlirt: '➖ RETIRER FLIRT (-3%)',
        adminLockFlirt: '🔓 VERROUILLER',
        adminUnlockFlirt: '🔒 DÉVERROUILLER',
        adminHeartsXpLabel: '❤️ CŒURS & ⭐ EXP (TESTS LVL) :',
        adminIdleEveryLabel: '⏱️ AUTO-BLAGUE TOUTES LES :',
        adminUnitMin: 'MIN',
        adminUnitSec: 'SEC',
        adminApplyIdle: '✔ RÉGLER',
        adminIdleOn: '🟢 ON',
        adminIdleOff: '🔴 OFF',
        adminFontColorLabel: '🎨 COULEUR POLICE :',
        adminFontBaseWord: 'BASE',
        adminFontResetWord: 'reset',
        adminFontWhiteLabel: 'Blanc',
        adminFontRainbowLabel: 'Arc-en-ciel RGB',
        adminFontPastelLabel: 'Pastel / Néon',
        adminRestoreBaseFont: '🔤 RESTAURER POLICE DE BASE',
        aiLangNote: 'Réponds exclusivement en français naturel.'
      }
    };

    let currentAppLang = 'pl';
    let isLanguageMenuOpen = false;

    function getTierTitleForLang(tier, lang = currentAppLang) {
      if (!tier) return 'STREET ROOKIE';
      if (tier.titles && tier.titles[lang]) return tier.titles[lang];
      return tier.title || 'STREET ROOKIE';
    }

    function applyAppLanguageUI(lang = currentAppLang) {
      const safeLang = UI_TRANSLATIONS[lang] ? lang : 'pl';
      currentAppLang = safeLang;
      const t = UI_TRANSLATIONS[safeLang];

      document.documentElement.lang = t.htmlLang;
      document.title = t.pageTitle;

      const setTextById = (id, val) => {
        const el = document.getElementById(id);
        if (el && typeof val === 'string') el.textContent = val;
      };
      const setPlaceholderById = (id, val) => {
        const el = document.getElementById(id);
        if (el && typeof val === 'string') el.placeholder = val;
      };

      setTextById('hudLvlWord', t.lvlLabel);
      setTextById('chooseMentorHeading', t.chooseMentor);
      const btnMentorPanel = document.getElementById('btnToggleMentorPanel');
      if (btnMentorPanel) btnMentorPanel.textContent = isMentorPanelCollapsed ? t.expandShort : t.collapseShort;
      const btnSoundtrackPanel = document.getElementById('btnToggleSoundtrackPanel');
      if (btnSoundtrackPanel) btnSoundtrackPanel.textContent = isSoundtrackPanelCollapsed ? t.expandShort : t.collapseShort;
      setTextById('badgeActiveMale', t.activeMale);
      setTextById('badgeActiveFemale', t.activeFemale);
      setTextById('btnResetCustomBase', t.baseBtn);
      setTextById('customBgLabel', t.bgLabel);
      setTextById('playerNameLabelSide', t.nameLabel);
      setPlaceholderById('playerCustomNameInput', t.namePlaceholder);

      setTextById('centerWorkspaceHeaderLabel', t.centerHeader);
      const btnCenterPanel = document.getElementById('btnToggleCenterPanel');
      if (btnCenterPanel) btnCenterPanel.textContent = isCenterWorkspaceCollapsed ? t.expandPanel : t.collapsePanel;

      setTextById('btnTrackMicro', t.trackMicro);
      setTextById('btnTrackMacro', t.trackMacro);
      setTextById('pillMicro1', t.pillMicro1);
      setTextById('pillMicro2', t.pillMicro2);
      setTextById('pillMacro1', t.pillMacro1);
      setTextById('pillMacro2', t.pillMacro2);
      setTextById('sdMicroHeading', t.sdHeading);
      const btnSdChart = document.getElementById('btnToggleSdChart');
      if (btnSdChart) btnSdChart.textContent = isSdChartCollapsed ? t.showChart : t.hideChart;
      setTextById('btnResetSdChart', t.resetChart);
      setTextById('sdPriceHeading', t.priceLabel);
      setTextById('sdDemandHeading', t.demandLabel);
      setTextById('sdSupplyHeading', t.supplyLabel);
      setTextById('sdTiltHeading', t.tiltHeading);
      setTextById('btnTiltTargetDemand', t.curveDemand);
      setTextById('btnTiltTargetSupply', t.curveSupply);
      setTextById('sdSlopeLabel', t.sdSlopeLabel);
      setTextById('sdVertLabel', t.sdVertLabel);

      setTextById('elHeading', t.elHeading);
      setTextById('elPriceChangePrefix', t.elPriceChangePrefix);
      setTextById('elNewPricePrefix', t.elNewPricePrefix);
      setTextById('elNewQtyPrefix', t.elNewQtyPrefix);
      setTextById('elTotalRevenueHeading', t.elTotalRevenueHeading);

      setTextById('macroHeading', t.macroHeading);
      const macroIntroEl = document.getElementById('macroIntroDesc');
      if (macroIntroEl && typeof t.macroIntroDesc === 'string') {
        macroIntroEl.innerHTML = t.macroIntroDesc;
      }
      setTextById('macroRateLabel', t.macroRateLabel);
      setTextById('btnSimQuarter', t.btnSimQuarter);
      setTextById('btnResetMacro', t.btnResetMacro);
      setTextById('macroInflLabel', t.macroInflLabel);
      setTextById('macroGdpLabel', t.macroGdpLabel);
      setTextById('macroUnempLabel', t.macroUnempLabel);

      if (typeof updateSupplyDemand === 'function') updateSupplyDemand();
      if (typeof drawMacroChart === 'function') drawMacroChart();

      setTextById('gdpCardC', t.gdpCardC);
      setTextById('gdpCardCDesc', t.gdpCardCDesc);
      setTextById('gdpCardI', t.gdpCardI);
      setTextById('gdpCardIDesc', t.gdpCardIDesc);
      setTextById('gdpCardG', t.gdpCardG);
      setTextById('gdpCardGDesc', t.gdpCardGDesc);
      setTextById('gdpCardXM', t.gdpCardXM);
      setTextById('gdpCardXMDesc', t.gdpCardXMDesc);

      setTextById('nav-lesson', t.navLesson);
      setTextById('nav-quiz', t.navQuiz);
      setTextById('nav-stats', t.navStats);
      setTextById('nav-settings', t.navSettings);
      setTextById('btnRandomTip', t.randomTip);

      setTextById('chatTitleHeading', t.chatTitle);
      setTextById('chatWelcomeText', t.chatWelcome);
      setPlaceholderById('econChatInput', t.chatPlaceholder);
      setTextById('btnChatSend', t.chatSend);

      setTextById('quizHeading', t.quizHeading);
      setTextById('btnQuizModeClosed', t.quizClosedBtn);
      setTextById('btnQuizModePractical', t.quizPracticalBtn);
      setTextById('quizTopicLabel', t.quizTopicLabel);
      setPlaceholderById('quizTopicInput', t.quizTopicPlaceholder);
      setTextById('btnGenerateTopicQuiz', t.quizGenerateBtn);
      setTextById('quizFileBtn', t.quizFileBtn);
      if (!activeQuizData.requirementsFileName) {
        setTextById('quizRequirementsFileBadge', t.quizNoFile);
      }
      setTextById('btnClearQuizRequirementsFile', t.quizRemoveFile);
      setTextById('quizQuestionsRange', t.quizQuestionsRange);
      setTextById('btnResetTopicQuiz', t.quizClearBtn);
      setTextById('btnSubmitTopicQuiz', t.quizSubmitBtn);
      setTextById('quizReviewHeading', t.quizReviewHeading);
      setTextById('quizScrollHint', t.quizScrollHint);

      setTextById('practicalTopicLabel', t.practicalTopicLabel);
      setPlaceholderById('practicalTopicInput', t.practicalTopicPlaceholder);
      setTextById('btnGeneratePracticalTask', t.practicalGenerateBtn);
      setTextById('practicalAnswerLabel', t.practicalAnswerLabel);
      setPlaceholderById('practicalUserAnswerInput', t.practicalAnswerPlaceholder);
      setTextById('btnSubmitPracticalAnswer', t.practicalSubmitBtn);
      setTextById('practicalModelHeading', t.practicalModelHeading);

      setTextById('quizWeaknessHeading', t.quizWeaknessHeading);
      setTextById('btnResetQuizWeaknessHistory', t.quizResetWeaknessBtn);

      setTextById('statsHeading', t.statsHeading);
      setTextById('statTotalXpLabel', t.statTotalXp);
      setTextById('statCorrectLabel', t.statCorrect);
      setTextById('statMentorLabel', t.statMentor);
      setTextById('statsNameTitle', t.statsNameTitle);
      setPlaceholderById('statsPlayerNameInput', t.statsNamePlaceholder);
      setTextById('statsClearNameBtn', t.statsClearNameBtn);
      setTextById('statsLadderHeading', t.statsLadderHeading);

      setTextById('cloudSaveHeading', t.cloudSaveHeading);
      setTextById('cloudProfilePrefix', t.cloudProfilePrefix);
      setTextById('cloudSaveNowBtn', t.cloudSaveNowBtn);
      setTextById('cloudRefreshBtn', t.cloudRefreshBtn);
      setTextById('cloudDownloadBtn', t.cloudDownloadBtn);
      setTextById('cloudOpenBtn', t.cloudOpenBtn);

      setTextById('settingsHeading', t.settingsHeading);
      setTextById('settingsSpriteDesc', t.settingsSpriteDesc);
      setTextById('settingsUploadVex', t.settingsUploadVex);
      setTextById('settingsUploadNyx', t.settingsUploadNyx);
      setTextById('settingsTestSmirk', t.settingsTestSmirk);

      setTextById('adminPanelTitle', t.adminTitle);
      const adminDescEl = document.getElementById('adminPanelDesc');
      if (adminDescEl && typeof t.adminDesc === 'string') adminDescEl.innerHTML = t.adminDesc;
      setTextById('btnAdminSendFlirt', t.adminSendFlirt);
      setTextById('btnAdminAddTokenVibe', t.adminAddTokenVibe);
      setTextById('btnAdminRemoveThreeFlirt', t.adminRemoveThreeFlirt);
      const adminLockBtn = document.getElementById('btnAdminToggleFlirtLock');
      if (adminLockBtn) {
        adminLockBtn.textContent = mentorState.flirtLocked ? t.adminUnlockFlirt : t.adminLockFlirt;
      }
      setTextById('adminHeartsXpLabel', t.adminHeartsXpLabel);
      setTextById('adminIdleEveryLabel', t.adminIdleEveryLabel);
      setTextById('adminIdleUnitMin', t.adminUnitMin);
      setTextById('adminIdleUnitSec', t.adminUnitSec);
      setTextById('btnAdminApplyIdleSeconds', t.adminApplyIdle);
      if (typeof syncAdminIdleToggleButtonUI === 'function') syncAdminIdleToggleButtonUI();
      setTextById('adminFontColorLabel', t.adminFontColorLabel);
      const fontPreviewEl = document.getElementById('adminFontColorPreview');
      const styleTag = document.getElementById('adminCustomFontColorStyle');
      if (fontPreviewEl && (!styleTag || !styleTag.textContent.trim())) {
        fontPreviewEl.textContent = t.adminFontBaseWord;
      }
      setTextById('btnAdminResetFontColor', t.adminFontResetWord);
      setTextById('adminFontWhiteLabel', t.adminFontWhiteLabel);
      setTextById('adminFontRainbowLabel', t.adminFontRainbowLabel);
      setTextById('adminFontPastelLabel', t.adminFontPastelLabel);
      setTextById('btnAdminRestoreBaseFont', t.adminRestoreBaseFont);
      if (typeof populateAdminFlirtDropdown === 'function') populateAdminFlirtDropdown();

      const langCodes = ['pl', 'en', 'de', 'fr'];
      const currentBadge = document.getElementById('currentLangBadge');
      if (currentBadge) currentBadge.textContent = safeLang.toUpperCase();

      langCodes.forEach((code) => {
        const btn = document.getElementById(`btnLang${code.charAt(0).toUpperCase()}${code.slice(1)}`);
        if (!btn) return;
        const isCurrent = code === safeLang;
        btn.classList.toggle('hidden', isCurrent);
        btn.className = isCurrent
          ? 'hidden pixel-btn bg-[#48cae4] text-[#0b0d12] font-pixel text-[8px] px-2.5 py-1.5 rounded text-center'
          : 'pixel-btn bg-[#252b38] text-slate-200 hover:text-white font-pixel text-[8px] px-2.5 py-1.5 rounded text-center';
      });

      syncMentorSpeakerLabels();
      updateHudUI();
    }

    function setLanguageMenuOpen(openState) {
      isLanguageMenuOpen = Boolean(openState);
      const menu = document.getElementById('languageDropdownMenu');
      const trigger = document.getElementById('btnLangActiveTrigger');
      const arrow = document.getElementById('langDropdownArrow');
      if (menu) menu.classList.toggle('hidden', !isLanguageMenuOpen);
      if (trigger) trigger.setAttribute('aria-expanded', isLanguageMenuOpen ? 'true' : 'false');
      if (arrow) arrow.textContent = isLanguageMenuOpen ? '▴' : '▾';
    }

    function toggleLanguageMenu(event) {
      if (event) event.stopPropagation();
      playBlip();
      setLanguageMenuOpen(!isLanguageMenuOpen);
    }
    window.toggleLanguageMenu = toggleLanguageMenu;

    function selectAppLanguageFromMenu(lang) {
      setLanguageMenuOpen(false);
      setAppLanguage(lang);
    }
    window.selectAppLanguageFromMenu = selectAppLanguageFromMenu;

    document.addEventListener('click', (event) => {
      if (!isLanguageMenuOpen) return;
      const switcher = document.getElementById('languageSwitcher');
      if (switcher && !switcher.contains(event.target)) {
        setLanguageMenuOpen(false);
      }
    });

    function setAppLanguage(lang) {
      playBlip();
      applyAppLanguageUI(lang);
      scheduleCloudSync();
      const confirmationByLang = {
        pl: 'Przełączono język aplikacji na polski!',
        en: 'Switched app language to English!',
        de: 'App-Sprache auf Deutsch umgestellt!',
        fr: 'Langue de l’application changée en français !'
      };
      triggerMentorReaction('talk', confirmationByLang[currentAppLang] || confirmationByLang.pl, { showBubble: true });
    }
    window.setAppLanguage = setAppLanguage;

    function getLevelInfo(rawXp) {
      const xp = Math.max(0, Math.round(Number(rawXp) || 0));
      let idx = 0;
      for (let i = 0; i < PUNK_LEVEL_TIERS.length; i++) {
        if (xp >= PUNK_LEVEL_TIERS[i].minXp) {
          idx = i;
        }
      }
      const currentTier = PUNK_LEVEL_TIERS[idx];
      const nextTier = PUNK_LEVEL_TIERS[idx + 1];
      const localizedTitle = getTierTitleForLang(currentTier, currentAppLang);

      if (nextTier) {
        const span = Math.max(1, nextTier.minXp - currentTier.minXp);
        const pct = Math.max(0, Math.min(100, Math.round(((xp - currentTier.minXp) / span) * 100)));
        return {
          level: currentTier.level,
          title: localizedTitle,
          pct,
          nextXp: nextTier.minXp
        };
      }

      const extraLevels = Math.floor((xp - currentTier.minXp) / 600);
      const level = currentTier.level + extraLevels;
      const baseXp = currentTier.minXp + extraLevels * 600;
      const nextXp = baseXp + 600;
      const pct = Math.max(0, Math.min(100, Math.round(((xp - baseXp) / 600) * 100)));

      return {
        level,
        title: `${localizedTitle} +${extraLevels}`,
        pct,
        nextXp
      };
    }
    window.getLevelInfo = getLevelInfo;

    function renderSingleChatBubbleToDom(sender, text) {
      const container = document.getElementById('econChatMessages');
      if (!container) return;
      const normalizedSender = sender === 'user' ? 'user' : 'mentor';
      const bubble = document.createElement('div');
      if (normalizedSender === 'user') {
        bubble.className = 'bg-[#162336] border border-[#48cae4]/50 rounded p-2 text-slate-100 self-end max-w-[92%]';
        bubble.innerHTML = `<strong class="text-[#48cae4]">TY:</strong> ${escapeHtml(text)}`;
      } else {
        const isFemale = animState.gender === 'female';
        const speakerLabel = isFemale ? 'NYX' : 'VEX';
        const nameClass = isFemale ? 'text-[#f472b6]' : 'text-[#4ade80]';
        bubble.className = 'bg-[#1d2432] border border-slate-700/70 rounded p-2 text-slate-200';
        bubble.innerHTML = `<strong class="${nameClass}">${speakerLabel}:</strong> ${escapeHtml(text)}`;
      }
      container.appendChild(bubble);
      container.scrollTop = container.scrollHeight;
    }

    function appendChatBubble(sender, text) {
      const cleanText = String(text ?? '').trim();
      if (!cleanText) return;

      const normalizedSender = sender === 'user' ? 'user' : 'mentor';
      savedChatTranscript.push({
        sender: normalizedSender,
        text: cleanText,
        ts: Date.now()
      });
      if (savedChatTranscript.length > 150) {
        savedChatTranscript.splice(0, savedChatTranscript.length - 150);
      }

      renderSingleChatBubbleToDom(normalizedSender, cleanText);

      if (typeof scheduleCloudSync === 'function') {
        scheduleCloudSync();
      }
    }
    window.appendChatBubble = appendChatBubble;

    const mentorState = {
      playerName: '',
      xp: 0,
      lives: 5,
      maxLives: 5,
      correctAnswers: 0,
      vibe: 15,
      flirtRewards: 0,
      flirtLocked: false
    };

    function getPlayerDisplayName() {
      const clean = String(mentorState.playerName || '').trim();
      return clean || 'graczu';
    }
    window.getPlayerDisplayName = getPlayerDisplayName;

    function syncPlayerNameInputs() {
      const val = String(mentorState.playerName || '');
      const sideInput = document.getElementById('playerCustomNameInput');
      const statsInput = document.getElementById('statsPlayerNameInput');
      if (sideInput && sideInput.value !== val) sideInput.value = val;
      if (statsInput && statsInput.value !== val) statsInput.value = val;
    }

    function setPlayerCustomName(rawName) {
      const cleaned = String(rawName || '').replace(/\s+/g, ' ').trim().slice(0, 24);
      mentorState.playerName = cleaned;
      syncPlayerNameInputs();
      scheduleCloudSync();
    }
    window.setPlayerCustomName = setPlayerCustomName;

    function renderLivesHearts() {
      const container = document.getElementById('heartsContainer');
      if (!container) return;
      const maxLives = Math.max(1, Number(mentorState.maxLives) || 5);
      const lives = Math.max(0, Math.min(maxLives, Number(mentorState.lives) ?? maxLives));
      let html = '';
      for (let i = 0; i < maxLives; i++) {
        html += i < lives
          ? '<span class="text-[#e04848]">♥</span>'
          : '<span class="text-slate-600">♥</span>';
      }
      container.innerHTML = html;
    }

    function createPixelHeartSvg(mainColor = '#f472b6', highlightColor = '#ffe4e6', size = 22) {
      const h = Math.max(14, Math.round(size * 0.92));
      return `<svg width="${size}" height="${h}" viewBox="0 0 12 11" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 1h3v1h2V1h3v1h1v4h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1V2h1V1z" fill="#0b0d12"/>
        <path d="M2 2h3v1h2V2h3v4H9v1H8v1H7v1H5V8H4V7H3V6H2V2z" fill="${mainColor}"/>
        <rect x="3" y="3" width="1" height="2" fill="${highlightColor}"/>
        <rect x="4" y="3" width="1" height="1" fill="${highlightColor}"/>
      </svg>`;
    }

    function createPixelSmokeSvg(variant = 0) {
      if (variant === 1) {
        return `<svg width="36" height="32" viewBox="0 0 18 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 1h4v1h3v1h2v2h2v3h-1v2h-2v2h-3v1H5v-1H2v-2H1V6h2V3h2V1z" fill="#0b0d12"/>
          <path d="M5 2h4v1h3v2h2v3h-1v2h-3v1H5v-1H2V6h2V3h1V2z" fill="#475569"/>
          <path d="M6 3h4v1h2v2h1v2h-2v1H6V8H4V5h2V3z" fill="#64748b"/>
          <rect x="7" y="4" width="3" height="2" fill="#94a3b8"/>
          <rect x="3" y="8" width="4" height="2" fill="#334155"/>
          <rect x="11" y="7" width="3" height="2" fill="#334155"/>
        </svg>`;
      }
      if (variant === 2) {
        return `<svg width="24" height="22" viewBox="0 0 12 11" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 1h5v1h2v2h1v3h-1v2H7v1H3V9H1V5h1V2h1V1z" fill="#0b0d12"/>
          <path d="M3 2h5v1h2v3H9v2H3V7H2V4h1V2z" fill="#64748b"/>
          <rect x="4" y="3" width="3" height="2" fill="#cbd5e1"/>
          <rect x="5" y="6" width="4" height="2" fill="#475569"/>
        </svg>`;
      }
      return `<svg width="32" height="30" viewBox="0 0 16 15" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 1h5v1h3v2h2v3h-1v2h2v2h-2v2H8v1H4v-1H2v-2H1V8h2V6H2V3h2V1z" fill="#0b0d12"/>
        <path d="M4 2h5v1h3v3h1v2h-2v1h2v2h-3v1H4v-1H2V8h2V6H3V3h1V2z" fill="#475569"/>
        <path d="M5 3h4v1h2v3H9v1H5V6H4V4h1V3z" fill="#94a3b8"/>
        <rect x="6" y="4" width="3" height="2" fill="#cbd5e1"/>
        <rect x="4" y="9" width="6" height="2" fill="#334155"/>
      </svg>`;
    }

    function triggerPortraitVibeAnimation(direction) {
      const layer = document.getElementById('portraitVibeFxLayer');
      if (!layer) return;

      const isUp = direction === 'up';
      const isFemale = animState.gender === 'female';
      const spots = isUp
        ? [
            { left: '2%', top: '16%', drift: '-14px', delay: 0, size: 22 },
            { left: '84%', top: '14%', drift: '14px', delay: 110, size: 22 },
            { left: '-6%', top: '44%', drift: '-18px', delay: 200, size: 18 },
            { left: '90%', top: '42%', drift: '18px', delay: 260, size: 18 },
            { left: '-3%', top: '68%', drift: '-15px', delay: 330, size: 22 },
            { left: '88%', top: '66%', drift: '15px', delay: 390, size: 20 },
            { left: '16%', top: '-4%', drift: '-10px', delay: 150, size: 20 },
            { left: '44%', top: '-8%', drift: '4px', delay: 480, size: 24 },
            { left: '72%', top: '-6%', drift: '10px', delay: 310, size: 20 },
            { left: '10%', top: '86%', drift: '-12px', delay: 440, size: 18 },
            { left: '36%', top: '90%', drift: '-6px', delay: 560, size: 20 },
            { left: '62%', top: '88%', drift: '8px', delay: 620, size: 18 },
            { left: '82%', top: '84%', drift: '12px', delay: 520, size: 20 },
            { left: '26%', top: '6%', drift: '-8px', delay: 700, size: 16 },
            { left: '64%', top: '8%', drift: '9px', delay: 760, size: 16 }
          ]
        : [
            { left: '-6%', top: '76%', drift: '-22px', delay: 0 },
            { left: '8%', top: '86%', drift: '-14px', delay: 60 },
            { left: '26%', top: '90%', drift: '-8px', delay: 110 },
            { left: '48%', top: '92%', drift: '6px', delay: 40 },
            { left: '68%', top: '88%', drift: '14px', delay: 90 },
            { left: '86%', top: '80%', drift: '22px', delay: 20 },
            { left: '-8%', top: '56%', drift: '-24px', delay: 150 },
            { left: '2%', top: '64%', drift: '-16px', delay: 220 },
            { left: '88%', top: '58%', drift: '24px', delay: 170 },
            { left: '80%', top: '68%', drift: '16px', delay: 250 },
            { left: '-6%', top: '32%', drift: '-20px', delay: 310 },
            { left: '4%', top: '42%', drift: '-12px', delay: 380 },
            { left: '88%', top: '34%', drift: '20px', delay: 330 },
            { left: '78%', top: '44%', drift: '12px', delay: 410 },
            { left: '4%', top: '12%', drift: '-16px', delay: 470 },
            { left: '22%', top: '4%', drift: '-10px', delay: 520 },
            { left: '44%', top: '0%', drift: '4px', delay: 490 },
            { left: '66%', top: '6%', drift: '12px', delay: 550 },
            { left: '84%', top: '14%', drift: '18px', delay: 500 },
            { left: '14%', top: '74%', drift: '-10px', delay: 620 },
            { left: '58%', top: '76%', drift: '10px', delay: 660 },
            { left: '36%', top: '82%', drift: '-6px', delay: 720 },
            { left: '76%', top: '72%', drift: '14px', delay: 780 },
            { left: '18%', top: '24%', drift: '-14px', delay: 840 },
            { left: '72%', top: '26%', drift: '14px', delay: 880 }
          ];

      spots.forEach((spot, idx) => {
        const el = document.createElement('div');
        el.className = `pixel-vibe-particle ${isUp ? 'pixel-vibe-heart' : 'pixel-vibe-smoke'}`;
        el.style.left = spot.left;
        el.style.top = spot.top;
        el.style.setProperty('--drift-x', spot.drift);
        el.style.animationDelay = `${spot.delay}ms`;

        if (isUp) {
          const palette = isFemale
            ? ['#f472b6', '#fb7185', '#e879f9']
            : ['#e04848', '#fb7185', '#f472b6'];
          const mainCol = palette[idx % palette.length];
          el.innerHTML = createPixelHeartSvg(mainCol, '#ffe4e6', spot.size || 22);
        } else {
          el.innerHTML = createPixelSmokeSvg(idx % 3);
        }

        layer.appendChild(el);
        setTimeout(() => {
          el.remove();
        }, 3200 + spot.delay);
      });
    }
    window.triggerPortraitVibeAnimation = triggerPortraitVibeAnimation;

    function setMentorVibeSafe(newVal, options = {}) {
      const prev = Number(mentorState.vibe) || 0;
      const clamped = Math.max(0, Math.min(100, Math.round(Number(newVal) || 0)));
      mentorState.vibe = clamped;
      const bondLabel = document.getElementById('bondMeterLabel');
      if (bondLabel) bondLabel.textContent = `💘 VIBE ${clamped}%`;

      if (!options.silent && clamped !== prev) {
        triggerPortraitVibeAnimation(clamped > prev ? 'up' : 'down');
      }
    }

    function updateHudUI() {
      const info = getLevelInfo(mentorState.xp);

      const lvlNumEl = document.getElementById('hudLevelNum');
      const lvlTitleEl = document.getElementById('hudLevelTitle');
      const xpDispEl = document.getElementById('xpDisplay');
      const xpBarEl = document.getElementById('hudXpBar');
      const statXpEl = document.getElementById('statTotalXp');
      const statCorrEl = document.getElementById('statCorrectAnswers');
      const statMentorEl = document.getElementById('statMentorName');
      const flirtBtn = document.getElementById('btnFlirtReward');

      if (lvlNumEl) lvlNumEl.textContent = String(info.level);
      if (lvlTitleEl) lvlTitleEl.textContent = info.title;
      if (xpDispEl) xpDispEl.textContent = info.nextXp ? `${mentorState.xp} / ${info.nextXp} XP` : `${mentorState.xp} XP`;
      if (xpBarEl) xpBarEl.style.width = `${info.pct}%`;
      if (statXpEl) statXpEl.textContent = String(mentorState.xp);
      if (statCorrEl) statCorrEl.textContent = String(mentorState.correctAnswers);
      if (statMentorEl) statMentorEl.textContent = animState.gender === 'female' ? 'NYX' : 'VEX';

      renderLivesHearts();
      setMentorVibeSafe(mentorState.vibe, { silent: true });

      if (flirtBtn) {
        const count = Math.max(0, Number(mentorState.flirtRewards) || 0);
        flirtBtn.textContent = mentorState.flirtLocked ? `🔒 FLIRT (${count})` : `💘 FLIRT (${count})`;
      }
    }
    window.updateHudUI = updateHudUI;

    function syncMentorSpeakerLabels() {
      const isFemale = animState.gender === 'female';
      const name = isFemale ? 'NYX' : 'VEX';
      const accentClass = isFemale ? 'text-[#f472b6]' : 'text-[#4ade80]';
      const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;

      const dlgName = document.getElementById('dialogueSpeakerName');
      if (dlgName) {
        dlgName.textContent = `${name}:`;
        dlgName.className = `font-pixel text-xs ${accentClass}`;
      }

      const urlInput = document.getElementById('customMentorUrlInput');
      const urlBtn = document.getElementById('btnApplyCustomMentorUrl');
      const promptPreviewEl = document.getElementById('customSpritePromptPreview');
      if (urlInput) {
        urlInput.placeholder = isFemale ? t.sheetPlaceholderFemale : t.sheetPlaceholderMale;
      }
      if (promptPreviewEl && typeof getCustomSpriteExamplePrompt === 'function') {
        promptPreviewEl.textContent = getCustomSpriteExamplePrompt();
      }
      if (urlBtn) {
        urlBtn.className = isFemale
          ? 'pixel-btn bg-[#252b38] text-[#f472b6] font-pixel text-[7px] px-1.5 py-1 rounded shrink-0'
          : 'pixel-btn bg-[#252b38] text-[#4ade80] font-pixel text-[7px] px-1.5 py-1 rounded shrink-0';
      }

      const bubbleName = document.getElementById('speechBubbleSpeaker');
      if (bubbleName) {
        bubbleName.textContent = `${name} // ODPOWIEDŹ`;
        bubbleName.className = `font-pixel text-[8px] ${accentClass}`;
      }

      const cardMale = document.getElementById('cardMentorMale');
      const cardFemale = document.getElementById('cardMentorFemale');
      const badgeMale = document.getElementById('badgeActiveMale');
      const badgeFemale = document.getElementById('badgeActiveFemale');

      if (cardMale && cardFemale) {
        if (isFemale) {
          cardMale.className = 'relative pixel-inset p-2 rounded flex flex-col items-center border-2 border-[#0b0d12] hover:border-slate-500 transition-all cursor-pointer';
          cardFemale.className = 'relative pixel-inset p-2 rounded flex flex-col items-center border-2 border-[#f472b6] bg-[#281d29] transition-all cursor-pointer';
          if (badgeMale) badgeMale.classList.add('hidden');
          if (badgeFemale) badgeFemale.classList.remove('hidden');
        } else {
          cardMale.className = 'relative pixel-inset p-2 rounded flex flex-col items-center border-2 border-[#4ade80] bg-[#1d2824] transition-all cursor-pointer';
          cardFemale.className = 'relative pixel-inset p-2 rounded flex flex-col items-center border-2 border-[#0b0d12] hover:border-slate-500 transition-all cursor-pointer';
          if (badgeMale) badgeMale.classList.remove('hidden');
          if (badgeFemale) badgeFemale.classList.add('hidden');
        }
      }

      updateHudUI();
    }
    window.syncMentorSpeakerLabels = syncMentorSpeakerLabels;

    let speechBubbleHideTimer = null;
    function showMentorSpeechBubble(text) {
      const bubble = document.getElementById('mentorSpeechBubble');
      const bubbleText = document.getElementById('mentorSpeechBubbleText');
      if (!bubble || !bubbleText) return;
      bubbleText.textContent = text;
      bubble.classList.remove('hidden');
      if (speechBubbleHideTimer) clearTimeout(speechBubbleHideTimer);
      speechBubbleHideTimer = setTimeout(() => {
        bubble.classList.add('hidden');
      }, 10000);
    }

    function hideMentorSpeechBubble() {
      const bubble = document.getElementById('mentorSpeechBubble');
      if (bubble) bubble.classList.add('hidden');
      if (speechBubbleHideTimer) clearTimeout(speechBubbleHideTimer);
    }
    window.hideMentorSpeechBubble = hideMentorSpeechBubble;

    let talkSequenceTimer = null;
    function triggerMentorReaction(mode = 'talk', text = '', options = {}) {
      const talkingBadge = document.getElementById('talkingBadge');

      if (text && options.showBubble) {
        showMentorSpeechBubble(text);
      }

      if (talkSequenceTimer) {
        clearInterval(talkSequenceTimer);
        talkSequenceTimer = null;
      }

      if (mode === 'smirk') {
        animState.smirkActive = true;
        animState.smirkTimer = 180;
        animState.isTalking = Boolean(text);
        animState.useSmirkInTalk = true;
      } else if (mode === 'focus') {
        animState.forcedFrame = 'focus';
        animState.forcedTimer = 140;
        animState.isTalking = Boolean(text);
        animState.useSmirkInTalk = false;
      } else {
        animState.isTalking = true;
        animState.useSmirkInTalk = false;
      }

      if (talkingBadge) talkingBadge.classList.remove('hidden');

      const durationMs = Math.min(5200, Math.max(1400, (text ? text.length : 40) * 32));
      const startTime = Date.now();
      let step = 0;

      talkSequenceTimer = setInterval(() => {
        step++;
        if (step % 2 === 0) playTalkTick();
        if (Date.now() - startTime >= durationMs) {
          clearInterval(talkSequenceTimer);
          talkSequenceTimer = null;
          animState.isTalking = false;
          animState.useSmirkInTalk = false;
          if (talkingBadge) talkingBadge.classList.add('hidden');
        }
      }, 150);
    }
    window.triggerMentorReaction = triggerMentorReaction;

    function triggerSmirkCelebration(msg) {
      playSuccess();
      triggerMentorReaction('smirk', msg || 'Świetny ruch! Rynek nie ma przed Tobą tajemnic.', { showBubble: true });
    }
    window.triggerSmirkCelebration = triggerSmirkCelebration;

    function setGender(gender) {
      playBlip();
      animState.gender = gender === 'female' ? 'female' : 'male';
      syncMentorSpeakerLabels();
      populateAdminFlirtDropdown();
      const intro = animState.gender === 'female'
        ? 'Nyx na łączach! Rozbijemy te wykresy popytu i podaży na drobne kawałki.'
        : 'Vex na stanowisku! Ustawmy ceny i sprawdźmy, kto tu naprawdę rządzi rynkiem.';
      triggerMentorReaction('talk', intro, { showBubble: true });
      scheduleCloudSync();
    }
    window.setGender = setGender;

    const RANDOM_ECON_TIPS = [
      'Pamiętaj: zmiana samej ceny przesuwa nas WZDŁUŻ krzywej popytu, a zmiana dochodu lub mody przesuwa CAŁĄ krzywą!',
      'Gdy cena leży powyżej równowagi (Qs > Qd), na półkach zostaje niesprzedany towar — czyli nadwyżka rynkowa.',
      'Dobra pierwszej potrzeby (np. leki, chleb) mają popyt nieelastyczny (|Ed| < 1) — podwyżka ceny zwiększa przychód sprzedawcy.',
      'Bank centralny podnosi stopy procentowe, żeby schłodzić akcję kredytową i zdusić zbyt wysoką inflację.',
      'W PKB liczymy tylko dobra i usługi finalne wytworzone w danym okresie — bez towarów z drugiej ręki i transferów socjalnych!'
    ];

    const recentStudiedTopics = [];

    function recordStudiedTopic(topic) {
      const clean = String(topic || '').trim();
      if (!clean) return;
      const filtered = recentStudiedTopics.filter((t) => normalizeTopicSlug(t) !== normalizeTopicSlug(clean));
      filtered.unshift(clean);
      recentStudiedTopics.length = 0;
      recentStudiedTopics.push(...filtered.slice(0, 3));
    }

    function getLastThreeStudiedTopics() {
      const candidates = [...recentStudiedTopics];
      const quizVal = (document.getElementById('quizTopicInput')?.value || activeQuizData.topic || '').trim();
      const practicalVal = (document.getElementById('practicalTopicInput')?.value || activePracticalTask.topic || '').trim();

      [quizVal, practicalVal].forEach((t) => {
        if (!t) return;
        if (!candidates.some((c) => normalizeTopicSlug(c) === normalizeTopicSlug(t))) {
          candidates.push(t);
        }
      });

      if (candidates.length === 0) {
        candidates.push('Popyt i podaż', 'Elastyczność cenowa', 'Inflacja i stopy procentowe');
      }
      return candidates.slice(0, 3);
    }

    function isEconomicChatMessage(text) {
      const norm = normalizeTopicSlug(text);
      const econKeywords = [
        'ekonom', 'mikro', 'makro', 'popyt', 'podaz', 'cena', 'rynek', 'inflac',
        'pkb', 'gdp', 'vat', 'podat', 'akcyz', 'pit', 'cit', 'stopa', 'stopy',
        'nbp', 'bank', 'kredyt', 'monopol', 'oligopol', 'elastycz', 'wykres',
        'krzyw', 'wzor', 'rownani', 'oblicz', 'zadani', 'quiz', 'kolokwi',
        'laffer', 'phillips', 'keynes', 'mnoznik', 'koszt', 'atc', 'avc', 'mc', 'mr',
        'przychod', 'zysk', 'strata', 'bezroboci', 'kurs', 'walut', 'eksport', 'import'
      ];
      return econKeywords.some((kw) => norm.includes(kw));
    }

    function rememberChatTopic(userText) {
      const clean = String(userText || '').replace(/\s+/g, ' ').trim();
      if (clean.length < 6) return;
      const snippet = clean.length > 72 ? `${clean.slice(0, 69)}...` : clean;
      const lower = snippet.toLowerCase();
      if (savedChatTopics.some((t) => t.toLowerCase() === lower)) return;
      savedChatTopics.unshift(snippet);
      if (savedChatTopics.length > 12) {
        savedChatTopics.length = 12;
      }
    }

    function getMentorPersonaPrompt(isCasualChat = false) {
      const playerName = String(mentorState.playerName || '').trim();
      const langRule = (UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl).aiLangNote;
      const addressRule = playerName
        ? `Gracz ma na imię "${playerName}". Zwracaj się do niego naturalnie po imieniu ("${playerName}") i NIGDY nie nazywaj go po nazwie rangi (np. nie mów "hej Street Rookie" ani "słuchaj Punk Squatter" zamiast imienia).`
        : 'Gracz nie wpisał jeszcze własnego imienia — zwracaj się do niego naturalnie i NIGDY nie używaj nazwy rangi jako imienia czy ksywki.';

      const backstory = animState.gender === 'female' ? MENTOR_BACKSTORY.female : MENTOR_BACKSTORY.male;

      if (isCasualChat) {
        return `${backstory}
ZASADY ROZMOWY NA LUZIE:
1. To jest normalna, ludzka, immersyjna rozmowa — budujcie relację, klimat i zaufanie.
2. Mów w swoim iconic punkowym, badassowym stylu: naturalnie, z charakterem, pazurem, odrobiną ciepła pod twardą skorupą.
3. NIE wciskaj ekonomii na siłę! Unikaj sztywnych porównań do popytu, podaży, inflacji czy banku centralnego. Pojedynczy, bardzo luźny żarcik raz na jakiś czas jest okej, ale 90% czasu rozmawiajcie jak normalni ludzie.
4. Od czasu do czasu (naturalnie, nie w każdej wiadomości) możesz subtelnie nawiązać do swojego backstory albo do rzeczy, o których wcześniej rozmawialiście.
${addressRule}
${langRule}
Nigdy nie wspominaj o AI, modelach językowych ani Gemini.`;
      }

      return `${backstory}
${addressRule}
${langRule}
Mów z punkowym pazurem i luzem, bez sztywnego podręcznikowego tonu, ale z pełną merytoryką, gdy tłumaczysz zagadnienia. Nigdy nie wspominaj o AI, modelach językowych ani Gemini.`;
    }

    async function fetchDynamicMentorLine(contextDescription, fallbackLine) {
      const apiKey = typeof __gemini_api_key !== 'undefined' ? __gemini_api_key : '';
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(apiKey)}`;
      const prompt = `${getMentorPersonaPrompt(false)}
Napisz jedną krótką, naturalną i pełną charakteru wypowiedź bezpośrednio reagującą na sytuację użytkownika:
${contextDescription}
Bez cudzysłowów wokół całej wypowiedzi i bez etykiet typu "Vex:" czy "Nyx:".`;

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }]
          })
        });
        if (!res.ok) return fallbackLine;
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
        return text || fallbackLine;
      } catch (e) {
        return fallbackLine;
      }
    }

    async function giveRandomTip() {
      playBlip();
      const lastThreeTopics = getLastThreeStudiedTopics();
      const topicsSummary = lastThreeTopics.join(', ');
      const fallbackTip = RANDOM_ECON_TIPS[Math.floor(Math.random() * RANDOM_ECON_TIPS.length)];
      const dynamicTip = await fetchDynamicMentorLine(
        `Użytkownik klika "Losuj wskazówkę". Ostatnie przerabiane tematy (maksymalnie 3) to: [${topicsSummary}]. Daj krótką, ostrą, punk-rockową podpowiedź, pułapkę kolokwialną albo powiązanie łączące te ostatnie tematy (lub nawiązujące do nich), bez wspominania o AI czy modelach.`,
        fallbackTip
      );
      triggerMentorReaction('talk', dynamicTip, { showBubble: true });
    }
    window.giveRandomTip = giveRandomTip;

    function startPortraitAnimationLoop() {
      if (!pCtx) return;
      function tick() {
        animState.breathTick++;
        const offsetY = Math.round(Math.sin(animState.breathTick * 0.05) * 1.5);

        animState.blinkCounter++;
        if (!animState.isBlinking && animState.blinkCounter >= animState.nextBlinkAt) {
          animState.isBlinking = true;
          animState.blinkCounter = 0;
          animState.nextBlinkAt = 110 + Math.floor(Math.random() * 90);
        } else if (animState.isBlinking && animState.blinkCounter >= 8) {
          animState.isBlinking = false;
          animState.blinkCounter = 0;
        }

        let currentFrame = 'idle';
        if (animState.smirkTimer > 0) {
          animState.smirkTimer--;
          currentFrame = 'smirk';
        } else if (animState.forcedTimer > 0) {
          animState.forcedTimer--;
          currentFrame = animState.forcedFrame || 'focus';
        } else if (animState.isTalking) {
          animState.talkTick++;
          if (animState.talkTick % 12 < 6) {
            currentFrame = 'talk';
          } else {
            currentFrame = animState.useSmirkInTalk ? 'smirk' : 'idle';
          }
        } else if (animState.isBlinking) {
          currentFrame = 'blink';
        }

        drawCroppedFrame(pCtx, 240, animState.gender, currentFrame, offsetY);
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    // =========================================================================
    // 3. NAVIGATION & LESSON SUB-VIEWS
    // =========================================================================
    let isMentorPanelCollapsed = false;
    let isCenterWorkspaceCollapsed = false;
    let isSdChartCollapsed = false;

    function syncFocusedChatLayout() {
      const mentorAside = document.getElementById('mentorSelectorAside');
      const centerSection = document.getElementById('centerWorkspaceSection');
      const portraitAside = document.getElementById('mentorPortraitAside');
      const chatSection = document.getElementById('econChatSection');
      const chatMessages = document.getElementById('econChatMessages');

      if (!mentorAside || !centerSection || !chatSection) return;

      const bothCollapsed = isMentorPanelCollapsed && isCenterWorkspaceCollapsed;
      const onlyCenterCollapsed = !isMentorPanelCollapsed && isCenterWorkspaceCollapsed;

      if (bothCollapsed) {
        mentorAside.className = 'lg:col-span-2 lg:col-start-1 lg:row-start-1 pixel-frame p-3 rounded-lg flex flex-col gap-3';
        centerSection.className = 'lg:col-span-2 lg:col-start-3 lg:row-start-1 flex flex-col gap-3';
        if (portraitAside) {
          portraitAside.className = 'lg:col-span-3 lg:col-start-10 lg:row-start-1 flex flex-col gap-3';
        }
        chatSection.className = 'lg:col-span-5 lg:col-start-5 lg:row-start-1 w-full pixel-frame p-4 rounded-lg flex flex-col gap-3 shadow-2xl border-2 border-[#48cae4]/50 transition-all duration-200';
        if (chatMessages) {
          chatMessages.className = 'pixel-inset p-3.5 rounded w-full h-[300px] sm:h-[340px] overflow-y-auto arcade-scroll flex flex-col gap-2 text-xs sm:text-sm leading-relaxed';
        }
      } else if (onlyCenterCollapsed) {
        mentorAside.className = 'lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:row-span-2 pixel-frame p-3 rounded-lg flex flex-col gap-3';
        centerSection.className = 'lg:col-span-7 lg:col-start-3 lg:row-start-1 flex flex-col gap-3';
        if (portraitAside) {
          portraitAside.className = 'lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:row-span-2 flex flex-col gap-3';
        }
        chatSection.className = 'lg:col-span-7 lg:col-start-3 lg:row-start-2 w-full pixel-frame p-4 rounded-lg flex flex-col gap-3 shadow-2xl border-2 border-[#48cae4]/50 transition-all duration-200';
        if (chatMessages) {
          chatMessages.className = 'pixel-inset p-3.5 rounded w-full h-[280px] sm:h-[320px] overflow-y-auto arcade-scroll flex flex-col gap-2 text-xs sm:text-sm leading-relaxed';
        }
      } else {
        mentorAside.className = 'lg:col-span-2 pixel-frame p-3 rounded-lg flex flex-col gap-3';
        centerSection.className = 'lg:col-span-7 flex flex-col gap-3';
        if (portraitAside) {
          portraitAside.className = 'lg:col-span-3 flex flex-col gap-3';
        }
        chatSection.className = 'lg:col-span-12 w-full pixel-frame p-3.5 sm:p-4 rounded-lg flex flex-col gap-2.5 transition-all duration-200';
        if (chatMessages) {
          chatMessages.className = 'pixel-inset p-3 rounded w-full h-36 sm:h-44 overflow-y-auto arcade-scroll flex flex-col gap-2 text-xs leading-relaxed';
        }
      }
    }

    function toggleMentorPanel(forceState) {
      playBlip();
      isMentorPanelCollapsed = typeof forceState === 'boolean'
        ? forceState
        : !isMentorPanelCollapsed;

      const bodyEl = document.getElementById('mentorPanelCollapsibleBody');
      const btnEl = document.getElementById('btnToggleMentorPanel');
      const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;

      if (bodyEl) bodyEl.classList.toggle('hidden', isMentorPanelCollapsed);
      if (btnEl) {
        btnEl.textContent = isMentorPanelCollapsed ? t.expandShort : t.collapseShort;
      }
      syncFocusedChatLayout();
    }
    window.toggleMentorPanel = toggleMentorPanel;

    function toggleCenterWorkspace(forceState) {
      playBlip();
      isCenterWorkspaceCollapsed = typeof forceState === 'boolean'
        ? forceState
        : !isCenterWorkspaceCollapsed;

      const bodyEl = document.getElementById('centerWorkspaceBody');
      const navEl = document.getElementById('centerWorkspaceNav');
      const btnEl = document.getElementById('btnToggleCenterPanel');
      const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;

      if (bodyEl) bodyEl.classList.toggle('hidden', isCenterWorkspaceCollapsed);
      if (navEl) navEl.classList.toggle('hidden', isCenterWorkspaceCollapsed);
      if (btnEl) {
        btnEl.textContent = isCenterWorkspaceCollapsed ? t.expandPanel : t.collapsePanel;
      }
      syncFocusedChatLayout();
    }
    window.toggleCenterWorkspace = toggleCenterWorkspace;

    function toggleSupplyDemandChart(forceState) {
      playBlip();
      isSdChartCollapsed = typeof forceState === 'boolean'
        ? forceState
        : !isSdChartCollapsed;

      const chartBox = document.getElementById('sdChartBoxWrapper');
      const controlsBox = document.getElementById('sdControlsBoxWrapper');
      const btnEl = document.getElementById('btnToggleSdChart');
      const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;

      if (chartBox) chartBox.classList.toggle('hidden', isSdChartCollapsed);
      if (controlsBox) {
        controlsBox.className = isSdChartCollapsed
          ? 'md:col-span-12 grid grid-cols-1 sm:grid-cols-2 gap-2.5'
          : 'md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5';
      }
      if (btnEl) {
        btnEl.textContent = isSdChartCollapsed ? t.showChart : t.hideChart;
      }
      if (!isSdChartCollapsed) {
        updateSupplyDemand();
      }
    }
    window.toggleSupplyDemandChart = toggleSupplyDemandChart;

    function switchMainView(viewName) {
      playBlip();
      if (isCenterWorkspaceCollapsed) {
        toggleCenterWorkspace(false);
      }
      const views = ['lesson', 'quiz', 'stats', 'settings'];
      views.forEach((v) => {
        const panel = document.getElementById(`view-${v}`);
        const navBtn = document.getElementById(`nav-${v}`);
        if (panel) panel.classList.toggle('hidden', v !== viewName);
        if (navBtn) {
          if (v === viewName) {
            navBtn.className = 'pixel-frame py-3 px-2 rounded font-pixel text-[10px] sm:text-xs text-[#48cae4] border-[#48cae4] bg-[#242b38] active';
          } else {
            navBtn.className = 'pixel-frame py-3 px-2 rounded font-pixel text-[10px] sm:text-xs text-slate-300 hover:text-white';
          }
        }
      });

      if (viewName === 'lesson') {
        updateSupplyDemand();
        drawMacroChart();
      } else if (viewName === 'quiz') {
        updateWeaknessTrackerUI();
        renderQuizQuestions();
      } else if (viewName === 'stats') {
        updateHudUI();
      }
    }
    window.switchMainView = switchMainView;

    function switchLessonTrack(track) {
      playBlip();
      const isMicro = track === 'micro';
      const btnMicro = document.getElementById('btnTrackMicro');
      const btnMacro = document.getElementById('btnTrackMacro');
      const microPills = document.getElementById('microSubPills');
      const macroPills = document.getElementById('macroSubPills');

      if (btnMicro) {
        btnMicro.className = isMicro
          ? 'pixel-btn px-3 py-2 rounded font-pixel text-[10px] bg-[#48cae4] text-[#0b0d12] active'
          : 'pixel-btn px-3 py-2 rounded font-pixel text-[10px] bg-[#252b38] text-slate-300';
      }
      if (btnMacro) {
        btnMacro.className = !isMicro
          ? 'pixel-btn px-3 py-2 rounded font-pixel text-[10px] bg-[#e04848] text-white active'
          : 'pixel-btn px-3 py-2 rounded font-pixel text-[10px] bg-[#252b38] text-slate-300';
      }
      if (microPills) microPills.classList.toggle('hidden', !isMicro);
      if (macroPills) macroPills.classList.toggle('hidden', isMicro);

      switchSubLesson(track, 1);
    }
    window.switchLessonTrack = switchLessonTrack;

    function switchSubLesson(track, num) {
      playBlip();
      ['lesson-micro-1', 'lesson-micro-2', 'lesson-macro-1', 'lesson-macro-2'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
      const activeEl = document.getElementById(`lesson-${track}-${num}`);
      if (activeEl) activeEl.classList.remove('hidden');

      if (track === 'micro') {
        const p1 = document.getElementById('pillMicro1');
        const p2 = document.getElementById('pillMicro2');
        if (p1) p1.className = num === 1 ? 'pixel-btn px-2.5 py-1 rounded text-[11px] font-bold bg-[#364156] text-white active' : 'pixel-btn px-2.5 py-1 rounded text-[11px] font-bold bg-[#1d222c] text-slate-400';
        if (p2) p2.className = num === 2 ? 'pixel-btn px-2.5 py-1 rounded text-[11px] font-bold bg-[#364156] text-white active' : 'pixel-btn px-2.5 py-1 rounded text-[11px] font-bold bg-[#1d222c] text-slate-400';
        if (num === 1) updateSupplyDemand();
        if (num === 2) updateElasticity();
      } else {
        const p1 = document.getElementById('pillMacro1');
        const p2 = document.getElementById('pillMacro2');
        if (p1) p1.className = num === 1 ? 'pixel-btn px-2.5 py-1 rounded text-[11px] font-bold bg-[#e04848] text-white active' : 'pixel-btn px-2.5 py-1 rounded text-[11px] font-bold bg-[#1d222c] text-slate-400';
        if (p2) p2.className = num === 2 ? 'pixel-btn px-2.5 py-1 rounded text-[11px] font-bold bg-[#e04848] text-white active' : 'pixel-btn px-2.5 py-1 rounded text-[11px] font-bold bg-[#1d222c] text-slate-400';
        if (num === 1) drawMacroChart();
      }
    }
    window.switchSubLesson = switchSubLesson;

    // =========================================================================
    // 4. INTERACTIVE SUPPLY & DEMAND LAB
    // =========================================================================
    let activeTiltCurve = 'demand';
    const curveSettings = {
      demand: { tiltDeg: 0, verticalShift: 0 },
      supply: { tiltDeg: 0, verticalShift: 0 }
    };

    function setTiltTargetCurve(target) {
      playBlip();
      activeTiltCurve = target === 'supply' ? 'supply' : 'demand';
      const btnD = document.getElementById('btnTiltTargetDemand');
      const btnS = document.getElementById('btnTiltTargetSupply');
      const tiltSlider = document.getElementById('sliderChartTilt');
      const vertSlider = document.getElementById('sliderCurveVertical');

      if (btnD && btnS) {
        if (activeTiltCurve === 'demand') {
          btnD.className = 'pixel-btn py-1.5 px-2 rounded text-[10px] font-bold bg-[#243246] text-[#48cae4] border border-[#48cae4] active';
          btnS.className = 'pixel-btn py-1.5 px-2 rounded text-[10px] font-bold bg-[#141923] text-slate-300 border border-slate-700';
        } else {
          btnD.className = 'pixel-btn py-1.5 px-2 rounded text-[10px] font-bold bg-[#141923] text-slate-300 border border-slate-700';
          btnS.className = 'pixel-btn py-1.5 px-2 rounded text-[10px] font-bold bg-[#331b23] text-[#e04848] border border-[#e04848] active';
        }
      }

      if (tiltSlider) tiltSlider.value = String(curveSettings[activeTiltCurve].tiltDeg);
      if (vertSlider) vertSlider.value = String(curveSettings[activeTiltCurve].verticalShift);
      updateSupplyDemand();
    }
    window.setTiltTargetCurve = setTiltTargetCurve;

    function clipLineToBox(pFn, qMin, qMax, pMin, pMax) {
      const pts = [];
      const addPt = (q, p) => {
        if (q >= qMin - 1e-6 && q <= qMax + 1e-6 && p >= pMin - 1e-6 && p <= pMax + 1e-6) {
          pts.push({ q: Math.max(qMin, Math.min(qMax, q)), p: Math.max(pMin, Math.min(pMax, p)) });
        }
      };

      addPt(qMin, pFn(qMin));
      addPt(qMax, pFn(qMax));

      const p0 = pFn(0);
      const p1 = pFn(1000);
      const slope = (p1 - p0) / 1000;
      if (Math.abs(slope) > 1e-7) {
        addPt((pMin - p0) / slope, pMin);
        addPt((pMax - p0) / slope, pMax);
      }

      if (pts.length < 2) {
        return [{ q: qMin, p: Math.max(pMin, Math.min(pMax, pFn(qMin))) }, { q: qMax, p: Math.max(pMin, Math.min(pMax, pFn(qMax))) }];
      }

      let bestA = pts[0];
      let bestB = pts[1];
      let maxDist = -1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot((pts[i].q - pts[j].q) / 1000, (pts[i].p - pts[j].p) / 120);
          if (d > maxDist) {
            maxDist = d;
            bestA = pts[i];
            bestB = pts[j];
          }
        }
      }
      return bestA.q <= bestB.q ? [bestA, bestB] : [bestB, bestA];
    }

    function updateSupplyDemand() {
      const canvas = document.getElementById('supplyDemandCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const price = Number(document.getElementById('sliderPrice')?.value || 60);
      const demandShiftPct = Number(document.getElementById('sliderDemandShift')?.value || 0);
      const supplyShiftPct = Number(document.getElementById('sliderSupplyShift')?.value || 0);
      const tiltVal = Number(document.getElementById('sliderChartTilt')?.value || 0);
      const vertVal = Number(document.getElementById('sliderCurveVertical')?.value || 0);

      curveSettings[activeTiltCurve].tiltDeg = tiltVal;
      curveSettings[activeTiltCurve].verticalShift = vertVal;

      const badgePrice = document.getElementById('badgePriceVal');
      const badgeDemand = document.getElementById('badgeDemandVal');
      const badgeSupply = document.getElementById('badgeSupplyVal');
      const badgeTilt = document.getElementById('badgeChartTiltVal');
      const badgeVert = document.getElementById('badgeCurveVerticalVal');

      if (badgePrice) badgePrice.textContent = `${price} PLN`;
      if (badgeDemand) badgeDemand.textContent = `${demandShiftPct > 0 ? '+' : ''}${demandShiftPct}%`;
      if (badgeSupply) badgeSupply.textContent = `${supplyShiftPct > 0 ? '+' : ''}${supplyShiftPct}%`;
      if (badgeTilt) badgeTilt.textContent = `${tiltVal > 0 ? '+' : ''}${tiltVal}°`;
      if (badgeVert) badgeVert.textContent = `${vertVal > 0 ? '+' : ''}${vertVal} PLN`;

      const dRad = ((45 - curveSettings.demand.tiltDeg * 0.65) * Math.PI) / 180;
      const sRad = ((45 - curveSettings.supply.tiltDeg * 0.65) * Math.PI) / 180;
      const mD = Math.max(0.08, Math.min(8, Math.tan(dRad)));
      const mS = Math.max(0.08, Math.min(8, Math.tan(sRad)));

      const q0D = 500 + demandShiftPct * 8;
      const p0D = 60 + curveSettings.demand.verticalShift;
      const q0S = 500 + supplyShiftPct * 8;
      const p0S = 60 + curveSettings.supply.verticalShift;

      const pDemandFn = (q) => p0D - mD * ((q - q0D) * 0.12);
      const pSupplyFn = (q) => p0S + mS * ((q - q0S) * 0.12);

      const qDemandAtP = (p) => q0D + (p0D - p) / (0.12 * mD);
      const qSupplyAtP = (p) => q0S + (p - p0S) / (0.12 * mS);

      const rawQd = qDemandAtP(price);
      const rawQs = qSupplyAtP(price);
      const qdClamped = Math.max(0, Math.min(1000, rawQd));
      const qsClamped = Math.max(0, Math.min(1000, rawQs));

      const eqQtyExact = (p0D - p0S + 0.12 * (mD * q0D + mS * q0S)) / (0.12 * (mD + mS));
      const eqPriceExact = pDemandFn(eqQtyExact);

      const readoutQdEl = document.getElementById('readoutQd');
      const readoutQsEl = document.getElementById('readoutQs');
      if (readoutQdEl) readoutQdEl.textContent = String(Math.round(qdClamped));
      if (readoutQsEl) readoutQsEl.textContent = String(Math.round(qsClamped));

      const banner = document.getElementById('sdStatusBanner');
      if (banner) {
        const diff = Math.round(qdClamped - qsClamped);
        const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;
        const fillVars = (tpl, vars) => String(tpl || '').replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
        const eqP = Math.round(eqPriceExact);
        const eqQ = Math.round(eqQtyExact);
        const qdRound = Math.round(qdClamped);
        const qsRound = Math.round(qsClamped);

        if (Math.abs(diff) <= 15) {
          banner.className = 'pixel-inset p-2.5 rounded border-l-4 border-[#4ade80] text-xs text-slate-200 leading-relaxed';
          banner.innerHTML = `<strong>${escapeHtml(t.sdEqTitle)}</strong> ${fillVars(t.sdEqBody, { price, qd: qdRound, qs: qsRound, eqP, eqQ })}`;
        } else if (diff > 15) {
          banner.className = 'pixel-inset p-2.5 rounded border-l-4 border-[#48cae4] text-xs text-slate-200 leading-relaxed';
          banner.innerHTML = `<strong>${escapeHtml(fillVars(t.sdShortageTitle, { diff }))}</strong> ${fillVars(t.sdShortageBody, { price, qd: qdRound, qs: qsRound, eqP, eqQ })}`;
        } else {
          banner.className = 'pixel-inset p-2.5 rounded border-l-4 border-[#e04848] text-xs text-slate-200 leading-relaxed';
          banner.innerHTML = `<strong>${escapeHtml(fillVars(t.sdSurplusTitle, { diff: Math.abs(diff) }))}</strong> ${fillVars(t.sdSurplusBody, { price, qd: qdRound, qs: qsRound, eqP, eqQ })}`;
        }
      }

      const w = canvas.width;
      const h = canvas.height;
      const padL = 46;
      const padR = 20;
      const padT = 20;
      const padB = 34;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      const toX = (q) => padL + (Math.max(0, Math.min(1000, q)) / 1000) * plotW;
      const toY = (p) => padT + plotH - (Math.max(0, Math.min(120, p)) / 120) * plotH;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#11151e';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const gx = padL + (plotW * i) / 5;
        ctx.beginPath();
        ctx.moveTo(gx, padT);
        ctx.lineTo(gx, padT + plotH);
        ctx.stroke();
      }
      for (let j = 0; j <= 6; j++) {
        const gy = padT + (plotH * j) / 6;
        ctx.beginPath();
        ctx.moveTo(padL, gy);
        ctx.lineTo(padL + plotW, gy);
        ctx.stroke();
      }

      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 10px "Fira Code", monospace';
      const tSd = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;
      ctx.fillText(tSd.macroChartPriceAxis || 'P (PLN)', 6, 14);
      ctx.fillText(tSd.macroChartQtyAxis || 'Q', w - 62, h - 8);
      for (let pTick = 20; pTick <= 120; pTick += 20) {
        ctx.fillText(String(pTick), 14, toY(pTick) + 3);
      }
      for (let qTick = 200; qTick <= 1000; qTick += 200) {
        ctx.fillText(String(qTick), toX(qTick) - 12, padT + plotH + 15);
      }

      const [dStart, dEnd] = clipLineToBox(pDemandFn, 0, 1000, 0, 120);
      ctx.strokeStyle = '#48cae4';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(toX(dStart.q), toY(dStart.p));
      ctx.lineTo(toX(dEnd.q), toY(dEnd.p));
      ctx.stroke();
      ctx.fillStyle = '#48cae4';
      ctx.font = 'bold 12px "Press Start 2P", monospace';
      ctx.fillText('D', Math.min(w - 22, toX(dEnd.q) - 12), Math.max(16, toY(dEnd.p) - 6));

      const [sStart, sEnd] = clipLineToBox(pSupplyFn, 0, 1000, 0, 120);
      ctx.strokeStyle = '#e04848';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(toX(sStart.q), toY(sStart.p));
      ctx.lineTo(toX(sEnd.q), toY(sEnd.p));
      ctx.stroke();
      ctx.fillStyle = '#e04848';
      ctx.fillText('S', Math.min(w - 22, toX(sEnd.q) - 12), Math.max(16, toY(sEnd.p) - 6));

      const py = toY(price);
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(padL + plotW, py);
      ctx.stroke();
      ctx.restore();

      if (eqQtyExact >= 0 && eqQtyExact <= 1000 && eqPriceExact >= 0 && eqPriceExact <= 120) {
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.arc(toX(eqQtyExact), toY(eqPriceExact), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0b0d12';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      if (rawQd >= 0 && rawQd <= 1000) {
        ctx.fillStyle = '#48cae4';
        ctx.beginPath();
        ctx.arc(toX(rawQd), py, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0b0d12';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      if (rawQs >= 0 && rawQs <= 1000) {
        ctx.fillStyle = '#e04848';
        ctx.beginPath();
        ctx.arc(toX(rawQs), py, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0b0d12';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
    window.updateSupplyDemand = updateSupplyDemand;

    function resetSupplyDemand() {
      playBlip();
      const sPrice = document.getElementById('sliderPrice');
      const sDemand = document.getElementById('sliderDemandShift');
      const sSupply = document.getElementById('sliderSupplyShift');
      const sTilt = document.getElementById('sliderChartTilt');
      const sVert = document.getElementById('sliderCurveVertical');

      if (sPrice) sPrice.value = '60';
      if (sDemand) sDemand.value = '0';
      if (sSupply) sSupply.value = '0';
      if (sTilt) sTilt.value = '0';
      if (sVert) sVert.value = '0';

      curveSettings.demand = { tiltDeg: 0, verticalShift: 0 };
      curveSettings.supply = { tiltDeg: 0, verticalShift: 0 };
      updateSupplyDemand();
    }
    window.resetSupplyDemand = resetSupplyDemand;

    // =========================================================================
    // 5. ELASTICITY & MACROECONOMICS LABS
    // =========================================================================
    let selectedElasticType = 'inelastic';

    function selectElasticGood(type) {
      playBlip();
      selectedElasticType = type === 'elastic' ? 'elastic' : 'inelastic';
      const btnIn = document.getElementById('btnGoodInelastic');
      const btnEl = document.getElementById('btnGoodElastic');
      if (btnIn && btnEl) {
        if (selectedElasticType === 'inelastic') {
          btnIn.className = 'pixel-btn p-2.5 rounded text-xs font-bold bg-[#364156] text-white active';
          btnEl.className = 'pixel-btn p-2.5 rounded text-xs font-bold bg-[#1d222c] text-slate-400';
        } else {
          btnIn.className = 'pixel-btn p-2.5 rounded text-xs font-bold bg-[#1d222c] text-slate-400';
          btnEl.className = 'pixel-btn p-2.5 rounded text-xs font-bold bg-[#364156] text-white active';
        }
      }
      updateElasticity();
    }
    window.selectElasticGood = selectElasticGood;

    function updateElasticity() {
      const pct = Number(document.getElementById('sliderElasticPrice')?.value || 0);
      const ed = selectedElasticType === 'inelastic' ? -0.2 : -2.2;
      const basePrice = selectedElasticType === 'inelastic' ? 10 : 100;
      const baseQty = 1000;

      const newPrice = basePrice * (1 + pct / 100);
      const qtyChangePct = ed * pct;
      const newQty = Math.max(0, Math.round(baseQty * (1 + qtyChangePct / 100)));
      const baseTr = basePrice * baseQty;
      const newTr = Math.round(newPrice * newQty);
      const trDeltaPct = Math.round(((newTr - baseTr) / baseTr) * 100);

      const lblPct = document.getElementById('elasticPriceChangeLabel');
      const lblPrice = document.getElementById('elNewPrice');
      const lblQty = document.getElementById('elNewQty');
      const lblTr = document.getElementById('elTotalRevenue');
      const lblDelta = document.getElementById('elRevenueDelta');
      const lblExp = document.getElementById('elExplanation');

      if (lblPct) lblPct.textContent = `${pct > 0 ? '+' : ''}${pct}%`;
      if (lblPrice) lblPrice.textContent = `${newPrice.toFixed(2)} PLN`;
      if (lblQty) lblQty.textContent = `${newQty} szt.`;
      if (lblTr) lblTr.textContent = `${newTr.toLocaleString('pl-PL')} PLN`;
      if (lblDelta) {
        lblDelta.textContent = `${trDeltaPct > 0 ? '+' : ''}${trDeltaPct}%`;
        lblDelta.className = trDeltaPct >= 0
          ? 'text-xs font-bold px-2 py-0.5 bg-emerald-950 text-[#4ade80] rounded'
          : 'text-xs font-bold px-2 py-0.5 bg-rose-950 text-[#e04848] rounded';
      }
      if (lblExp) {
        if (pct === 0) {
          lblExp.textContent = 'Przesuń suwak zmiany ceny, aby zaobserwować reakcję przychodów firmy.';
        } else if (selectedElasticType === 'inelastic') {
          lblExp.textContent = pct > 0
            ? 'Popyt nieelastyczny (|Ed| = 0.2): klienci nadal muszą kupić chleb/leki, więc mimo podwyżki ceny przychód całkowity TR rośnie!'
            : 'Popyt nieelastyczny: obniżka ceny przyciąga niewiele nowych kupujących, dlatego przychód całkowity spada.';
        } else {
          lblExp.textContent = pct > 0
            ? 'Popyt elastyczny (|Ed| = 2.2): wysoka podwyżka ceny biletów VIP zniechęca wielu fanów — spadek sprzedaży przewyższa wzrost ceny i TR spada!'
            : 'Popyt elastyczny: obniżka ceny wywołuje lawinowy wzrost sprzedaży biletów VIP, zwiększając przychód całkowity!';
        }
      }
    }
    window.updateElasticity = updateElasticity;

    const macroState = {
      inflation: 9.5,
      gdp: 3.2,
      unemployment: 5.1,
      history: [{ q: 'Q0', inf: 9.5, gdp: 3.2 }]
    };

    function previewInterestRate() {
      const rate = Number(document.getElementById('sliderInterestRate')?.value || 5.0);
      const el = document.getElementById('interestRateVal');
      if (el) el.textContent = `${rate.toFixed(1)}%`;
    }
    window.previewInterestRate = previewInterestRate;

    function drawMacroChart() {
      const canvas = document.getElementById('macroChartCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const tMacro = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#11151e';
      ctx.fillRect(0, 0, w, h);

      const padL = 34;
      const padR = 16;
      const padT = 18;
      const padB = 24;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      const yTarget = padT + plotH - ((2.5 + 4) / 18) * plotH;
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(padL, yTarget);
      ctx.lineTo(padL + plotW, yTarget);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#facc15';
      ctx.font = '9px "Fira Code", monospace';
      ctx.fillText(tMacro.macroChartTarget || 'Cel 2.5%', padL + 4, yTarget - 4);
      const pts = macroState.history;
      const stepX = pts.length > 1 ? plotW / (pts.length - 1) : plotW;
      const toY = (val) => padT + plotH - ((Math.max(-4, Math.min(14, val)) + 4) / 18) * plotH;

      ctx.strokeStyle = '#e04848';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      pts.forEach((pt, idx) => {
        const x = padL + idx * stepX;
        const y = toY(pt.inf);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      pts.forEach((pt, idx) => {
        const x = padL + idx * stepX;
        const y = toY(pt.gdp);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.fillStyle = '#e04848';
      ctx.fillText(tMacro.macroChartInflLegend || '■ Inflacja', w - 140, 13);
      ctx.fillStyle = '#4ade80';
      ctx.fillText(tMacro.macroChartGdpLegend || '■ PKB', w - 62, 13);
    }

    function simulateQuarter() {
      playBlip();
      const rate = Number(document.getElementById('sliderInterestRate')?.value || 5.0);
      const neutralRate = 4.5;
      const gap = rate - neutralRate;

      macroState.inflation = Number(Math.max(0.5, Math.min(14.0, macroState.inflation - gap * 0.42 + (Math.random() - 0.5) * 0.25)).toFixed(1));
      macroState.gdp = Number(Math.max(-3.5, Math.min(6.5, macroState.gdp - gap * 0.28 + 0.15)).toFixed(1));
      macroState.unemployment = Number(Math.max(3.0, Math.min(14.0, macroState.unemployment - macroState.gdp * 0.12 + 0.22)).toFixed(1));

      macroState.history.push({
        q: `Q${macroState.history.length}`,
        inf: macroState.inflation,
        gdp: macroState.gdp
      });
      if (macroState.history.length > 10) macroState.history.shift();

      const infEl = document.getElementById('macroInflation');
      const gdpEl = document.getElementById('macroGdpGrowth');
      const unempEl = document.getElementById('macroUnemployment');
      if (infEl) infEl.textContent = `${macroState.inflation.toFixed(1)}%`;
      if (gdpEl) gdpEl.textContent = `${macroState.gdp >= 0 ? '+' : ''}${macroState.gdp.toFixed(1)}%`;
      if (unempEl) unempEl.textContent = `${macroState.unemployment.toFixed(1)}%`;

      drawMacroChart();

      const tSim = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;
      const gdpFormatted = `${macroState.gdp >= 0 ? '+' : ''}${macroState.gdp.toFixed(1)}`;
      const fillSimVars = (tpl, vars) => String(tpl || '').replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));

      if (macroState.inflation >= 1.8 && macroState.inflation <= 3.2 && macroState.gdp > 0.5) {
        const prevInfo = getLevelInfo(mentorState.xp);
        mentorState.xp += 40;
        const nextInfo = getLevelInfo(mentorState.xp);
        updateHudUI();
        scheduleCloudSync();
        if (nextInfo.level > prevInfo.level) {
          celebrateLevelUpWithAi(nextInfo, 40, `miękkie lądowanie: inflacja ${macroState.inflation}%, PKB +${macroState.gdp}%`);
        } else {
          triggerSmirkCelebration(fillSimVars(tSim.macroSoftLandingMsg, { inf: macroState.inflation, gdp: gdpFormatted }));
        }
      } else if (macroState.gdp < -1.0) {
        triggerMentorReaction('focus', fillSimVars(tSim.macroRecessionMsg, { rate: rate.toFixed(1), gdp: gdpFormatted }), { showBubble: true });
      }
    }
    window.simulateQuarter = simulateQuarter;

    function resetMacroSim() {
      playBlip();
      macroState.inflation = 9.5;
      macroState.gdp = 3.2;
      macroState.unemployment = 5.1;
      macroState.history = [{ q: 'Q0', inf: 9.5, gdp: 3.2 }];
      const sRate = document.getElementById('sliderInterestRate');
      if (sRate) sRate.value = '5.0';
      previewInterestRate();
      const infEl = document.getElementById('macroInflation');
      const gdpEl = document.getElementById('macroGdpGrowth');
      const unempEl = document.getElementById('macroUnemployment');
      if (infEl) infEl.textContent = '9.5%';
      if (gdpEl) gdpEl.textContent = '+3.2%';
      if (unempEl) unempEl.textContent = '5.1%';
      drawMacroChart();
    }
    window.resetMacroSim = resetMacroSim;

    // =========================================================================
    // 6. QUIZ ENGINE (SCIENTIFIC SOURCES + ADAPTIVE WEAKNESS LOOP)
    // =========================================================================
    const activeQuizData = {
      topic: 'Mikro i makroekonomia',
      questionCount: 6,
      requirementsFileName: '',
      requirementsText: '',
      requirementsImageDataUrl: '',
      requirementsImageMimeType: '',
      questions: [],
      sources: [],
      visualStimulus: null,
      visualStimuli: [],
      generationId: 0
    };
    const selectedQuizAnswers = {};
    const confirmedQuizAnswers = {};
    let currentQuizStepIndex = 0;
    const QUIZ_WEAKNESS_STORAGE_KEY = 'punkecon_quiz_weakness_history_v1';
    let quizWeaknessHistory = {};

    function shouldTopicUseVisualStimulus(topic, requirementsText = '') {
      if (activeQuizData.requirementsImageDataUrl) return true;
      const combined = normalizeTopicSlug(`${topic} ${requirementsText}`);
      const visualTriggers = [
        'wykres', 'krzyw', 'parabol', 'odczyt', 'czytani', 'diagram', 'schemat', 'rysun',
        'obraz', 'graf', 'chart', 'graph', 'curve', 'plot', 'diagramm', 'courbe',
        'graphique', 'popyt', 'podaz', 'rownowag', 'laffer', 'phillips', 'ppf',
        'elastycz', 'monopol', 'nadwyzk', 'niedobor', 'pkb', 'inflacj', 'koszt',
        'atc', 'avc', 'afc', 'mc', 'mr', 'uzyteczn', 'obojentn', 'izokwant', 'lorenz',
        'gini', 'keynes', 'is lm', 'islm', 'mnoznik', 'podatk', 'akcyz', 'vat'
      ];
      return visualTriggers.some((kw) => combined.includes(kw));
    }

    function detectNonlinearChartArchetype(topic, requirementsText = '') {
      const norm = normalizeTopicSlug(`${topic} ${requirementsText}`);
      if (norm.includes('monopol')) {
        return {
          kind: 'monopoly-curves',
          curveMeaning: 'Opadający popyt (D), dwukrotnie bardziej stroma krzywa przychodu krańcowego (MR), rosnąca krzywa kosztu krańcowego (MC) przecinająca MR w Q*=40 oraz parabola/krzywa U przeciętnego kosztu całkowitego (ATC) wyznaczająca marżę i zysk/stratę.',
          title: '📈 WYKRES MONOPOLU (D, MR, MC, ATC, P* i Q*)',
          caption: 'Kształt krzywych ma znaczenie: minimum Q* wyznacza przecięcie MR z MC, a wysokość P* odczytuje się na krzywej D powyżej Q* (z uwzględnieniem ATC).'
        };
      }
      if (norm.includes('laffer') || norm.includes('parabol') || norm.includes('kwadratow')) {
        return {
          kind: 'parabola-peak',
          curveMeaning: 'Parabola wklęsła (z wyraźnym wierzchołkiem maksimum), gdzie rosnąca część lewa pokazuje wzrost wpływów wraz ze stawką, a opadająca część prawa pokazuje efekt erozji bazy podatkowej powyżej optimum t*.',
          title: '📈 PARABOLA Z MAKSIMUM (KRZYWA LAFFERA / FUNKCJA KWADRATOWA)',
          caption: 'Wierzchołek paraboli wyznacza optimum; odczyt po lewej vs po prawej stronie wierzchołka decyduje o kierunku zmian po zmianie argumentu.'
        };
      }
      if (norm.includes('atc') || norm.includes('avc') || norm.includes('afc') || norm.includes('koszt') || norm.includes('skali')) {
        return {
          kind: 'u-curve-parabola',
          curveMeaning: 'Krzywe w kształcie litery U (paraboliczne doliny kosztów przeciętnych ATC i AVC) odzwierciedlające korzyści skali (spadek kosztu jednostkowego) do optimum oraz niekorzyści skali (wzrost kosztu) za punktem minimum, gdzie MC przecina ATC od dołu.',
          title: '📈 KRZYWE KOSZTÓW W KSZTAŁCIE U (ATC, AVC, MC)',
          caption: 'Kształt litery U ma kluczowe znaczenie: na lewo od minimum ATC koszt jednostkowy spada (korzyści skali), na prawo rośnie (niekorzyści skali), a MC przecina ATC w jego najniższym punkcie.'
        };
      }
      if (norm.includes('uzyteczn') || norm.includes('obojentn') || norm.includes('izokwant') || norm.includes('mrs')) {
        return {
          kind: 'convex-indifference',
          curveMeaning: 'Krzywe wypukłe względem początku układu współrzędnych odzwierciedlające malejącą krańcową stopę substytucji (MRS) — im więcej dobra X kosztem Y, tym mniejszą ilość Y konsument jest gotów oddać za kolejną jednostkę X.',
          title: '📈 KRZYWE WYPUKŁE (OBOJĘTNOŚCI / IZOKWANTY & MRS)',
          caption: 'Wypukłość krzywych pokazuje malejącą substytucyjność: nachylenie (MRS) jest strome na lewym krańcu i spłaszcza się na prawym krańcu.'
        };
      }
      if (norm.includes('lorenz') || norm.includes('gini') || norm.includes('nierownosc')) {
        return {
          kind: 'lorenz-curve',
          curveMeaning: 'Wypukła w dół krzywa Lorenza zestawiona z przekątną równego podziału — im większe wygięcie krzywej w dół pod przekątną, tym większa koncentracja dochodów/majątku i wyższy współczynnik Giniego.',
          title: '📈 KRZYWA LORENZA I NIERÓWNOŚCI DOCHODOWE',
          caption: 'Stopień wygięcia krzywej Lorenza pod linią równego podziału bezpośrednio obrazuje skalę nierówności w gospodarce.'
        };
      }
      if (norm.includes('phillips') || norm.includes('bezroboci') || norm.includes('inflac')) {
        return {
          kind: 'phillips-curve',
          curveMeaning: 'Nieliniowa (wypukła) krzywa Phillipsa — przy bardzo niskim bezrobociu presja płacowa i inflacja rosną coraz szybciej, natomiast przy wysokim bezrobociu dalszy jego wzrost słabiej obniża inflację.',
          title: '📈 NIELINIOWA KRZYWA PHILLIPSA (INFLACJA VS BEZROBOCIE)',
          caption: 'Nieliniowość krzywej oznacza, że „koszt” zbijania inflacji bezrobociem i reakcja cen zależą od aktualnego punktu na krzywej.'
        };
      }
      return {
        kind: 'adaptive-economic-curve',
        curveMeaning: 'Dobór kształtu krzywych wynika bezpośrednio z relacji ekonomicznej w zadaniu (np. nieliniowa/krzywoliniowa reakcja krańcowa, przesunięcie całej krzywej lub punkt przecięcia decydujący o nadwyżce/niedoborze/optimum).',
        title: '📈 WYKRES DOPASOWANY DO ZADANIA EKONOMICZNEGO',
        caption: 'Przeanalizuj kształt krzywych, punkty charakterystyczne i wartości na osiach — kształt relacji ma wpływ na odpowiedź.'
      };
    }

    function getRequirementsImageInlinePart() {
      if (!activeQuizData.requirementsImageDataUrl) return null;
      const commaIdx = activeQuizData.requirementsImageDataUrl.indexOf(',');
      if (commaIdx === -1) return null;
      const base64Data = activeQuizData.requirementsImageDataUrl.slice(commaIdx + 1);
      if (!base64Data) return null;
      return {
        inlineData: {
          mimeType: activeQuizData.requirementsImageMimeType || 'image/png',
          data: base64Data
        }
      };
    }

    function extractInlineImagesFromHtmlOrMarkdown(rawText) {
      const text = String(rawText || '');
      const dataUrlMatch = text.match(/data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)/);
      if (dataUrlMatch) {
        return {
          dataUrl: dataUrlMatch[0],
          mimeType: dataUrlMatch[1]
        };
      }
      return null;
    }

    async function generateEconomicChartImageWithAi(topic, customImagePrompt = '') {
      const apiKey = typeof __gemini_api_key !== 'undefined' ? __gemini_api_key : '';
      if (!apiKey) return null;

      const promptText = String(customImagePrompt || '').trim() ||
        `Clean, high-contrast educational economics chart on a dark slate #0d111a background for topic "${topic}". Carefully select curve shapes based on the economic logic of the task (do NOT default to plain straight lines if the task involves non-linear relationships, parabolas, U-shaped cost curves, convex indifference/isoquant curves, Lorenz curve, Phillips curve, or monopoly MR/MC/ATC curves; use smooth curves or straight lines strictly as economically meaningful for the problem). When the task tests identifying economic areas or points (such as consumer surplus, producer surplus, deadweight loss DWL triangle, total revenue rectangle TR = P*Q, economic profit area, or optimal output Q* at MR=MC), shade distinct regions and label them clearly with bold capital letters A, B, C, D, E so the student can identify which letter corresponds to which economic concept. ALWAYS plot multiple clearly visible reference points on the chart (such as P1, P2, P3 or Q1, Q2, Q3 or E1, E2, E3) with bright colored dots, dashed projection lines to both axes, axis tick labels, and directional arrows showing movement between points so questions can ask about reading and comparing multiple points on the same graph. Include clear axes with numeric tick marks, dashed reference lines to axes, crisp cyan #48cae4, coral #e04848, pink #f472b6, and gold #facc15 lines, legible labels.`;

      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: promptText }] }],
            generationConfig: {
              responseModalities: ['IMAGE']
            }
          })
        });
        if (!res.ok) return null;
        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const imgPart = parts.find((p) => p.inlineData && p.inlineData.data);
        if (imgPart) {
          const mime = imgPart.inlineData.mimeType || 'image/png';
          return `data:${mime};base64,${imgPart.inlineData.data}`;
        }
      } catch (e) {}
      return null;
    }

    function buildOfflineEconomicChartSvg(topic = '') {
      const norm = normalizeTopicSlug(`${topic} ${activeQuizData.requirementsText}`);
      const archetype = detectNonlinearChartArchetype(topic, activeQuizData.requirementsText);

      if (archetype.kind === 'monopoly-curves' || norm.includes('monopol')) {
        return `<svg viewBox="0 0 520 265" class="w-full max-h-[275px] block" xmlns="http://www.w3.org/2000/svg">
          <rect width="520" height="265" fill="#0d111a"/>
          <polygon points="70,32 265,115 70,115" fill="rgba(72, 202, 228, 0.16)"/>
          <polygon points="70,115 265,115 70,200" fill="rgba(74, 222, 128, 0.16)"/>
          <polygon points="200,87 265,115 200,115" fill="rgba(250, 204, 21, 0.22)"/>
          <polygon points="200,87 265,115 200,143" fill="rgba(244, 114, 182, 0.28)"/>
          <g stroke="#243044" stroke-width="1">
            <line x1="70" y1="25" x2="70" y2="210"/><line x1="70" y1="210" x2="480" y2="210"/>
            <line x1="265" y1="115" x2="265" y2="210" stroke="#4ade80" stroke-dasharray="5,4"/>
            <line x1="70" y1="115" x2="265" y2="115" stroke="#4ade80" stroke-dasharray="5,4"/>
            <line x1="200" y1="87" x2="200" y2="210" stroke="#f472b6" stroke-dasharray="4,4"/>
          </g>
          <line x1="70" y1="32" x2="430" y2="185" stroke="#48cae4" stroke-width="3"/>
          <line x1="70" y1="200" x2="420" y2="45" stroke="#e04848" stroke-width="3"/>
          <text x="108" y="92" fill="#48cae4" font-family="Press Start 2P, monospace" font-size="11">[A]</text>
          <text x="108" y="152" fill="#4ade80" font-family="Press Start 2P, monospace" font-size="11">[B]</text>
          <text x="208" y="120" fill="#f472b6" font-family="Press Start 2P, monospace" font-size="10">[D]</text>
          <text x="188" y="226" fill="#f472b6" font-family="Fira Code, monospace" font-size="10" font-weight="bold">Q_t</text>
          <text x="255" y="226" fill="#4ade80" font-family="Fira Code, monospace" font-size="10" font-weight="bold">Q*</text>
          <text x="434" y="188" fill="#48cae4" font-family="Fira Code, monospace" font-size="11" font-weight="bold">D</text>
          <text x="424" y="42" fill="#e04848" font-family="Fira Code, monospace" font-size="11" font-weight="bold">S</text>
          <line x1="155" y1="68" x2="155" y2="210" stroke="#facc15" stroke-dasharray="3,3" opacity="0.7"/>
          <line x1="70" y1="68" x2="155" y2="68" stroke="#facc15" stroke-dasharray="3,3" opacity="0.7"/>
          <line x1="345" y1="149" x2="345" y2="210" stroke="#38bdf8" stroke-dasharray="3,3" opacity="0.7"/>
          <line x1="70" y1="149" x2="345" y2="149" stroke="#38bdf8" stroke-dasharray="3,3" opacity="0.7"/>
          <path d="M 161 72 L 258 111" fill="none" stroke="#facc15" stroke-width="1.6" stroke-dasharray="4,3"/>
          <path d="M 271 118 L 339 146" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4,3"/>
          <circle cx="155" cy="68" r="6" fill="#facc15" stroke="#0b0d12" stroke-width="1.5"/>
          <circle cx="265" cy="115" r="6.5" fill="#4ade80" stroke="#0b0d12" stroke-width="1.5"/>
          <circle cx="345" cy="149" r="6" fill="#38bdf8" stroke="#0b0d12" stroke-width="1.5"/>
          <rect x="163" y="51" width="68" height="16" rx="3" fill="#131a26" stroke="#facc15" stroke-width="1"/>
          <text x="167" y="63" fill="#facc15" font-family="Fira Code, monospace" font-size="10" font-weight="bold">P1 (Q1)</text>
          <rect x="273" y="96" width="68" height="16" rx="3" fill="#131a26" stroke="#4ade80" stroke-width="1"/>
          <text x="277" y="108" fill="#4ade80" font-family="Fira Code, monospace" font-size="10" font-weight="bold">P2 (Q2)</text>
          <rect x="353" y="132" width="68" height="16" rx="3" fill="#131a26" stroke="#38bdf8" stroke-width="1"/>
          <text x="357" y="144" fill="#38bdf8" font-family="Fira Code, monospace" font-size="10" font-weight="bold">P3 (Q3)</text>
          <text x="142" y="226" fill="#facc15" font-family="Fira Code, monospace" font-size="10" font-weight="bold">Q1</text>
          <text x="334" y="226" fill="#38bdf8" font-family="Fira Code, monospace" font-size="10" font-weight="bold">Q3</text>
          <text x="26" y="72" fill="#facc15" font-family="Fira Code, monospace" font-size="10" font-weight="bold">P1</text>
          <text x="26" y="153" fill="#38bdf8" font-family="Fira Code, monospace" font-size="10" font-weight="bold">P3</text>
          <text x="16" y="20" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">P (PLN)</text>
          <text x="435" y="232" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Q (szt.)</text>
        </svg>`;
      }

      if (archetype.kind === 'parabola-peak' || norm.includes('laffer')) {
        return `<svg viewBox="0 0 520 250" class="w-full max-h-[260px] block" xmlns="http://www.w3.org/2000/svg">
          <rect width="520" height="250" fill="#0d111a"/>
          <g stroke="#243044" stroke-width="1">
            <line x1="65" y1="30" x2="65" y2="205"/><line x1="65" y1="205" x2="480" y2="205"/>
            <line x1="270" y1="50" x2="270" y2="205" stroke="#facc15" stroke-dasharray="5,4"/>
            <line x1="65" y1="50" x2="270" y2="50" stroke="#facc15" stroke-dasharray="5,4"/>
          </g>
          <path d="M 65 205 Q 270 -85 465 205" fill="none" stroke="#48cae4" stroke-width="3.5"/>
          <circle cx="270" cy="50" r="5.5" fill="#4ade80"/>
          <text x="278" y="48" fill="#4ade80" font-family="Fira Code, monospace" font-size="11" font-weight="bold">T_max = 120</text>
          <text x="16" y="22" fill="#94a3b8" font-family="Fira Code, monospace" font-size="11">Wpływy T (mln)</text>
          <text x="345" y="232" fill="#94a3b8" font-family="Fira Code, monospace" font-size="11">Stawka podatku (t %)</text>
          <text x="60" y="222" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="10">0%</text>
          <text x="258" y="222" fill="#facc15" font-family="Fira Code, monospace" font-size="10" font-weight="bold">t*=50%</text>
          <text x="446" y="222" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="10">100%</text>
        </svg>`;
      }

      if (archetype.kind === 'u-curve-parabola') {
        return `<svg viewBox="0 0 520 260" class="w-full max-h-[270px] block" xmlns="http://www.w3.org/2000/svg">
          <rect width="520" height="260" fill="#0d111a"/>
          <g stroke="#1e293b" stroke-width="1">
            <line x1="70" y1="35" x2="475" y2="35"/><line x1="70" y1="85" x2="475" y2="85"/>
            <line x1="70" y1="135" x2="475" y2="135"/><line x1="70" y1="185" x2="475" y2="185"/>
            <line x1="160" y1="25" x2="160" y2="210"/><line x1="260" y1="25" x2="260" y2="210"/><line x1="360" y1="25" x2="360" y2="210"/>
          </g>
          <line x1="70" y1="22" x2="70" y2="210" stroke="#94a3b8" stroke-width="2"/>
          <line x1="70" y1="210" x2="482" y2="210" stroke="#94a3b8" stroke-width="2"/>
          <path d="M 105 45 Q 250 225 425 42" fill="none" stroke="#48cae4" stroke-width="3.2"/>
          <path d="M 105 95 Q 220 230 385 88" fill="none" stroke="#facc15" stroke-width="2.6" stroke-dasharray="6,3"/>
          <path d="M 135 190 Q 225 140 250 135 Q 295 125 360 32" fill="none" stroke="#e04848" stroke-width="3"/>
          <line x1="70" y1="135" x2="250" y2="135" stroke="#4ade80" stroke-dasharray="4,3"/>
          <line x1="250" y1="135" x2="250" y2="210" stroke="#4ade80" stroke-dasharray="4,3"/>
          <circle cx="250" cy="135" r="5.5" fill="#4ade80"/>
          <text x="430" y="45" fill="#48cae4" font-family="Fira Code, monospace" font-size="11" font-weight="bold">ATC</text>
          <text x="390" y="92" fill="#facc15" font-family="Fira Code, monospace" font-size="11" font-weight="bold">AVC</text>
          <text x="366" y="36" fill="#e04848" font-family="Fira Code, monospace" font-size="11" font-weight="bold">MC</text>
          <text x="16" y="20" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Koszt (PLN)</text>
          <text x="445" y="242" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Q (szt.)</text>
          <text x="236" y="226" fill="#4ade80" font-family="Fira Code, monospace" font-size="10" font-weight="bold">Q*=250</text>
          <text x="30" y="139" fill="#4ade80" font-family="Fira Code, monospace" font-size="10">P*=40</text>
        </svg>`;
      }

      if (archetype.kind === 'convex-indifference') {
        return `<svg viewBox="0 0 520 260" class="w-full max-h-[270px] block" xmlns="http://www.w3.org/2000/svg">
          <rect width="520" height="260" fill="#0d111a"/>
          <line x1="70" y1="22" x2="70" y2="210" stroke="#94a3b8" stroke-width="2"/>
          <line x1="70" y1="210" x2="482" y2="210" stroke="#94a3b8" stroke-width="2"/>
          <line x1="95" y1="45" x2="430" y2="195" stroke="#facc15" stroke-width="2.2" stroke-dasharray="6,4"/>
          <path d="M 115 35 Q 175 155 445 178" fill="none" stroke="#48cae4" stroke-width="3.2"/>
          <path d="M 155 30 Q 215 130 460 150" fill="none" stroke="#f472b6" stroke-width="2.6"/>
          <line x1="70" y1="120" x2="235" y2="120" stroke="#4ade80" stroke-dasharray="4,3"/>
          <line x1="235" y1="120" x2="235" y2="210" stroke="#4ade80" stroke-dasharray="4,3"/>
          <circle cx="235" cy="120" r="5.5" fill="#4ade80"/>
          <text x="448" y="182" fill="#48cae4" font-family="Fira Code, monospace" font-size="11" font-weight="bold">U1</text>
          <text x="462" y="152" fill="#f472b6" font-family="Fira Code, monospace" font-size="11" font-weight="bold">U2</text>
          <text x="242" y="112" fill="#4ade80" font-family="Fira Code, monospace" font-size="11" font-weight="bold">E (Optimum)</text>
          <text x="16" y="20" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Dobro Y</text>
          <text x="435" y="242" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Dobro X</text>
        </svg>`;
      }

      if (archetype.kind === 'lorenz-curve') {
        return `<svg viewBox="0 0 520 250" class="w-full max-h-[260px] block" xmlns="http://www.w3.org/2000/svg">
          <rect width="520" height="250" fill="#0d111a"/>
          <rect x="85" y="30" width="180" height="180" fill="none" stroke="#64748b" stroke-width="1.5"/>
          <line x1="85" y1="210" x2="265" y2="30" stroke="#4ade80" stroke-width="2" stroke-dasharray="5,4"/>
          <path d="M 85 210 Q 195 204 265 30" fill="rgba(244, 114, 182, 0.16)" stroke="#f472b6" stroke-width="3"/>
          <text x="285" y="65" fill="#4ade80" font-family="Fira Code, monospace" font-size="11">Linia równego podziału</text>
          <text x="285" y="95" fill="#f472b6" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Krzywa Lorenza</text>
          <text x="285" y="125" fill="#facc15" font-family="Fira Code, monospace" font-size="11">Obszar A = współczynnik Giniego</text>
          <text x="80" y="226" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="10">0%</text>
          <text x="252" y="226" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="10">100%</text>
        </svg>`;
      }

      if (archetype.kind === 'phillips-curve' || norm.includes('phillips') || norm.includes('bezroboci') || norm.includes('inflac')) {
        return `<svg viewBox="0 0 520 250" class="w-full max-h-[260px] block" xmlns="http://www.w3.org/2000/svg">
          <rect width="520" height="250" fill="#0d111a"/>
          <line x1="70" y1="22" x2="70" y2="210" stroke="#94a3b8" stroke-width="2"/>
          <line x1="70" y1="210" x2="482" y2="210" stroke="#94a3b8" stroke-width="2"/>
          <path d="M 105 32 Q 155 168 455 190" fill="none" stroke="#f472b6" stroke-width="3.2"/>
          <line x1="255" y1="25" x2="255" y2="210" stroke="#4ade80" stroke-width="2" stroke-dasharray="5,4"/>
          <path d="M 155 96 Q 210 154 315 172" fill="none" stroke="#facc15" stroke-width="1.6" stroke-dasharray="4,3"/>
          <circle cx="155" cy="96" r="5" fill="#facc15"/>
          <circle cx="215" cy="154" r="5" fill="#4ade80"/>
          <circle cx="315" cy="172" r="5" fill="#48cae4"/>
          <text x="163" y="90" fill="#facc15" font-family="Fira Code, monospace" font-size="10" font-weight="bold">P1 (π=7%, u=3%)</text>
          <text x="223" y="148" fill="#4ade80" font-family="Fira Code, monospace" font-size="10" font-weight="bold">P2 (π=3%, u=5%)</text>
          <text x="323" y="166" fill="#48cae4" font-family="Fira Code, monospace" font-size="10" font-weight="bold">P3 (π=2%, u=8%)</text>
          <text x="262" y="42" fill="#4ade80" font-family="Fira Code, monospace" font-size="10" font-weight="bold">LRPC (NAIRU)</text>
          <text x="415" y="182" fill="#f472b6" font-family="Fira Code, monospace" font-size="11" font-weight="bold">SRPC</text>
          <text x="16" y="20" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Inflacja π (%)</text>
          <text x="410" y="238" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Bezrobocie u (%)</text>
        </svg>`;
      }

      return `<svg viewBox="0 0 520 265" class="w-full max-h-[275px] block" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="265" fill="#0d111a"/>
        <polygon points="70,32 265,115 70,115" fill="rgba(72, 202, 228, 0.16)"/>
        <polygon points="70,115 265,115 70,200" fill="rgba(74, 222, 128, 0.16)"/>
        <polygon points="200,87 265,115 200,115" fill="rgba(250, 204, 21, 0.22)"/>
        <polygon points="200,87 265,115 200,143" fill="rgba(244, 114, 182, 0.28)"/>
        <g stroke="#243044" stroke-width="1">
          <line x1="70" y1="25" x2="70" y2="210"/><line x1="70" y1="210" x2="480" y2="210"/>
          <line x1="265" y1="115" x2="265" y2="210" stroke="#4ade80" stroke-dasharray="5,4"/>
          <line x1="70" y1="115" x2="265" y2="115" stroke="#4ade80" stroke-dasharray="5,4"/>
          <line x1="200" y1="87" x2="200" y2="210" stroke="#f472b6" stroke-dasharray="4,4"/>
        </g>
        <line x1="70" y1="32" x2="430" y2="185" stroke="#48cae4" stroke-width="3"/>
        <line x1="70" y1="200" x2="420" y2="45" stroke="#e04848" stroke-width="3"/>
        <circle cx="265" cy="115" r="5.5" fill="#4ade80"/>
        <text x="108" y="92" fill="#48cae4" font-family="Press Start 2P, monospace" font-size="11">[A]</text>
        <text x="108" y="152" fill="#4ade80" font-family="Press Start 2P, monospace" font-size="11">[B]</text>
        <text x="208" y="120" fill="#f472b6" font-family="Press Start 2P, monospace" font-size="10">[D]</text>
        <text x="274" y="108" fill="#4ade80" font-family="Fira Code, monospace" font-size="11" font-weight="bold">E*</text>
        <text x="188" y="226" fill="#f472b6" font-family="Fira Code, monospace" font-size="10" font-weight="bold">Q_t</text>
        <text x="255" y="226" fill="#4ade80" font-family="Fira Code, monospace" font-size="10" font-weight="bold">Q*</text>
        <text x="434" y="188" fill="#48cae4" font-family="Fira Code, monospace" font-size="11" font-weight="bold">D</text>
        <text x="424" y="42" fill="#e04848" font-family="Fira Code, monospace" font-size="11" font-weight="bold">S</text>
        <circle cx="155" cy="68" r="4.5" fill="#facc15"/>
        <circle cx="265" cy="115" r="5.5" fill="#4ade80"/>
        <circle cx="345" cy="149" r="4.5" fill="#38bdf8"/>
        <text x="163" y="64" fill="#facc15" font-family="Fira Code, monospace" font-size="10" font-weight="bold">E1</text>
        <text x="274" y="108" fill="#4ade80" font-family="Fira Code, monospace" font-size="11" font-weight="bold">E2</text>
        <text x="353" y="145" fill="#38bdf8" font-family="Fira Code, monospace" font-size="10" font-weight="bold">E3</text>
        <text x="16" y="20" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">P (PLN)</text>
        <text x="435" y="232" fill="#cbd5e1" font-family="Fira Code, monospace" font-size="11" font-weight="bold">Q (szt.)</text>
      </svg>`;
    }

    function renderVisualStimulusContainer(prefix, visualObj, isLoading = false) {
      const box = document.getElementById(`${prefix}VisualStimulusBox`);
      const titleEl = document.getElementById(`${prefix}VisualStimulusTitle`);
      const statusEl = document.getElementById(`${prefix}VisualStimulusStatus`);
      const contentEl = document.getElementById(`${prefix}VisualStimulusContent`);
      const captionEl = document.getElementById(`${prefix}VisualStimulusCaption`);
      if (!box || !contentEl) return;

      if (isLoading) {
        box.classList.remove('hidden');
        if (titleEl) titleEl.textContent = '🎨 GENERUJĘ WYKRES / MATERIAŁ WIZUALNY DO ZADANIA...';
        if (statusEl) statusEl.textContent = 'Trwa generowanie obrazu...';
        contentEl.innerHTML = `<div class="p-6 text-center text-xs text-[#48cae4] animate-pulse">⏳ Rysuję krzywe, parabole i punkty pomiarowe do zadania...</div>`;
        if (captionEl) captionEl.textContent = '';
        return;
      }

      const itemsList = Array.isArray(visualObj)
        ? visualObj.filter(Boolean)
        : (visualObj ? [visualObj] : []);

      if (itemsList.length === 0) {
        box.classList.add('hidden');
        contentEl.innerHTML = '';
        if (captionEl) captionEl.textContent = '';
        return;
      }

      box.classList.remove('hidden');
      if (itemsList.length > 1) {
        if (titleEl) titleEl.textContent = `📈 ZESTAW WYKRESÓW DO ZADAŃ (${itemsList.length} PLANSZE)`;
        if (statusEl) {
          const aiCount = itemsList.filter((it) => it.imageUrl).length;
          statusEl.textContent = aiCount > 0 ? `Wygenerowano ${aiCount}/${itemsList.length} obrazów AI` : `Wygenerowano ${itemsList.length} wykresów SVG`;
        }
        contentEl.className = 'w-full rounded overflow-hidden border border-slate-700 bg-[#0d111a] grid grid-cols-1 md:grid-cols-2 gap-2.5 p-2.5';
        contentEl.innerHTML = itemsList.map((it, idx) => {
          const mediaHtml = it.imageUrl
            ? `<img src="${it.imageUrl}" alt="${escapeHtml(it.title || `Wykres #${idx + 1}`)}" class="w-full max-h-[220px] object-contain block rounded" />`
            : (it.svgHtml || '');
          return `<div class="rounded border border-slate-700/80 bg-[#111622] p-2 flex flex-col gap-1.5">
            <div class="flex items-center justify-between gap-2 text-[10px]">
              <span class="font-pixel text-[8px] text-[#facc15]">WYKRES #${idx + 1}</span>
              <span class="text-slate-300 truncate">${escapeHtml(it.title || '')}</span>
            </div>
            <div class="w-full rounded overflow-hidden bg-[#0d111a] flex items-center justify-center min-h-[140px]">${mediaHtml}</div>
            ${it.caption ? `<p class="text-[10px] text-slate-300 leading-snug">${escapeHtml(it.caption)}</p>` : ''}
          </div>`;
        }).join('');
        if (captionEl) {
          captionEl.textContent = 'Każdy wykres (#1, #2, ...) może zawierać inne punkty odniesienia lub strefy [A–D] przypisane do kolejnych zadań.';
        }
        return;
      }

      const single = itemsList[0];
      contentEl.className = 'w-full rounded overflow-hidden border border-slate-700 bg-[#0d111a] flex items-center justify-center min-h-[160px]';
      if (titleEl) titleEl.textContent = single.title || '📈 WYKRES / MATERIAŁ WIZUALNY DO ODCZYTANIA';
      if (statusEl) statusEl.textContent = single.imageUrl ? 'Obraz wygenerowany przez AI' : 'Wykres krzywych / paraboli SVG';

      if (single.imageUrl) {
        contentEl.innerHTML = `<img src="${single.imageUrl}" alt="${escapeHtml(single.title || 'Wykres ekonomiczny')}" class="w-full max-h-[290px] object-contain block" />`;
      } else if (single.svgHtml) {
        contentEl.innerHTML = single.svgHtml;
      }

      if (captionEl) {
        captionEl.textContent = single.caption || 'Przeanalizuj powyższy wykres i odczytaj z niego wartości potrzebne do rozwiązania zadań.';
      }
    }

    function loadQuizWeaknessHistory() {
      try {
        const raw = localStorage.getItem(QUIZ_WEAKNESS_STORAGE_KEY);
        if (raw) {
          const parsed = safeJsonParse(raw, {});
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            quizWeaknessHistory = parsed;
          }
        }
      } catch (e) {
        quizWeaknessHistory = {};
      }
    }

    function saveQuizWeaknessHistory() {
      try {
        localStorage.setItem(QUIZ_WEAKNESS_STORAGE_KEY, JSON.stringify(quizWeaknessHistory));
      } catch (e) {}
    }

    loadQuizWeaknessHistory();

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function normalizeTopicSlug(text) {
      return String(text || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/ł/g, 'l')
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function getClampedQuizQuestionCount() {
      const inputEl = document.getElementById('quizQuestionCountInput');
      const sliderEl = document.getElementById('quizQuestionCountSlider');
      const rawVal = inputEl && inputEl.value !== '' ? Number(inputEl.value) : Number(sliderEl?.value || activeQuizData.questionCount || 6);
      const clamped = Math.max(6, Math.min(30, Math.round(Number.isFinite(rawVal) ? rawVal : 6)));
      activeQuizData.questionCount = clamped;
      return clamped;
    }

    function syncQuizQuestionCountLabel(source = 'slider') {
      const sliderEl = document.getElementById('quizQuestionCountSlider');
      const inputEl = document.getElementById('quizQuestionCountInput');
      let val = 6;
      if (source === 'input' && inputEl) {
        if (inputEl.value === '') return;
        val = Number(inputEl.value);
      } else if (sliderEl) {
        val = Number(sliderEl.value);
      }
      const clamped = Math.max(6, Math.min(30, Math.round(Number.isFinite(val) ? val : 6)));
      activeQuizData.questionCount = clamped;
      if (sliderEl) sliderEl.value = String(clamped);
      if (inputEl) inputEl.value = String(clamped);
    }
    window.syncQuizQuestionCountLabel = syncQuizQuestionCountLabel;

    function updateWeaknessTrackerUI() {
      const summaryEl = document.getElementById('quizWeaknessSummaryText');
      if (!summaryEl) return;
      const entries = Object.entries(quizWeaknessHistory)
        .filter(([, stats]) => (Number(stats?.debt) || 0) > 0 || (Number(stats?.wrongCount) || 0) > 0)
        .sort((a, b) => (Number(b[1]?.debt) || 0) - (Number(a[1]?.debt) || 0));

      if (entries.length === 0) {
        summaryEl.textContent = 'Brak zapisanych słabych obszarów — system automatycznie wyłapie tematy, w których pojawią się błędy.';
        return;
      }

      const topTags = entries.slice(0, 4).map(([cat, st]) => `${cat} (błędy: ${st.wrongCount || 0}, priorytet: ${st.debt || 0})`);
      summaryEl.textContent = `Priorytetowe powtórki w kolejnych quizach: ${topTags.join(' • ')}`;
    }

    function resetQuizWeaknessHistory() {
      playBlip();
      quizWeaknessHistory = {};
      saveQuizWeaknessHistory();
      updateWeaknessTrackerUI();
      scheduleCloudSync();
      triggerMentorReaction('talk', 'Historia błędów i słabych obszarów została wyzerowana!', { showBubble: true });
    }
    window.resetQuizWeaknessHistory = resetQuizWeaknessHistory;

    function clearQuizRequirementsFile() {
      playBlip();
      activeQuizData.requirementsFileName = '';
      activeQuizData.requirementsText = '';
      activeQuizData.requirementsImageDataUrl = '';
      activeQuizData.requirementsImageMimeType = '';
      const fileInput = document.getElementById('uploadQuizRequirementsFile');
      const badge = document.getElementById('quizRequirementsFileBadge');
      const clearBtn = document.getElementById('btnClearQuizRequirementsFile');
      if (fileInput) fileInput.value = '';
      if (badge) badge.textContent = (UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl).quizNoFile;
      if (clearBtn) clearBtn.classList.add('hidden');
    }
    window.clearQuizRequirementsFile = clearQuizRequirementsFile;

    document.getElementById('uploadQuizRequirementsFile')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const badge = document.getElementById('quizRequirementsFileBadge');
      const clearBtn = document.getElementById('btnClearQuizRequirementsFile');

      if (file.type && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          activeQuizData.requirementsFileName = file.name;
          activeQuizData.requirementsText = `Załączony obraz z zadaniem / wykresem: ${file.name}. Przeanalizuj dokładnie wszystkie liczby, osie, krzywe i treść widoczną na obrazie.`;
          activeQuizData.requirementsImageDataUrl = String(ev.target?.result || '');
          activeQuizData.requirementsImageMimeType = file.type || 'image/png';
          if (badge) badge.textContent = `🖼️ ${file.name}`;
          if (clearBtn) clearBtn.classList.remove('hidden');
          playSuccess();
        };
        reader.readAsDataURL(file);
        return;
      }

      if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          activeQuizData.requirementsFileName = file.name;
          activeQuizData.requirementsText = `Załączony dokument PDF z zadaniami: ${file.name}. Przeanalizuj całą treść oraz wykresy/tabele z dokumentu.`;
          activeQuizData.requirementsImageDataUrl = String(ev.target?.result || '');
          activeQuizData.requirementsImageMimeType = 'application/pdf';
          if (badge) badge.textContent = `📑 ${file.name}`;
          if (clearBtn) clearBtn.classList.remove('hidden');
          playSuccess();
        };
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const rawContent = String(ev.target?.result || '');
        const embeddedImg = extractInlineImagesFromHtmlOrMarkdown(rawContent);
        activeQuizData.requirementsFileName = file.name;
        activeQuizData.requirementsText = rawContent.replace(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g, '[ZAŁĄCZONY OBRAZ W PLIKU]').slice(0, 6000);
        activeQuizData.requirementsImageDataUrl = embeddedImg ? embeddedImg.dataUrl : '';
        activeQuizData.requirementsImageMimeType = embeddedImg ? embeddedImg.mimeType : '';
        if (badge) badge.textContent = embeddedImg ? `📄🖼️ ${file.name}` : `📄 ${file.name}`;
        if (clearBtn) clearBtn.classList.remove('hidden');
        playSuccess();
      };
      reader.readAsText(file);
    });

    const SCIENTIFIC_ECON_BANK = [
      {
        category: 'Podatki pośrednie i bezpośrednie',
        source: 'J.E. Stiglitz, Ekonomia sektora publicznego; Ministerstwo Finansów RP',
        q: 'Czym różni się podatek pośredni (np. VAT, akcyza) od podatku bezpośredniego (np. PIT, CIT)?',
        options: [
          'Podatek pośredni jest wliczony w cenę towaru lub usługi, a jego ciężar ekonomiczny ponosi ostateczny nabywca',
          'Podatek pośredni płaci wyłącznie sektor bankowy od rezerw obowiązkowych',
          'Podatek bezpośredni nalicza się wyłącznie na granicy celnej przy imporcie towarów',
          'Podatek pośredni nigdy nie wpływa na cenę detaliczną w sklepie'
        ],
        correct: 0,
        explanation: 'W podatkach pośrednich (VAT, akcyza) podatnik formalny (sprzedawca) różni się od podatnika rzeczywistego (konsumenta), który ponosi ciężar w cenie zakupu.'
      },
      {
        category: 'Podatki pośrednie i bezpośrednie',
        source: 'N.G. Mankiw, Zasady ekonomii — rozdz. Opodatkowanie i elastyczność',
        q: 'Kto ponosi większą część ciężaru ekonomicznego (incydencji) podatku akcyzowego nałożonego na dobro o bardzo nieelastycznym popycie (np. paliwo lub papierosy)?',
        options: [
          'Konsumenci w postaci wyższej ceny detalicznej, ponieważ słabo reagują na podwyżki ceny',
          'Wyłącznie producenci, bo prawo zabrania podnoszenia cen po zmianie akcyzy',
          'Zagraniczni importerzy surowców, niezależnie od rynku krajowego',
          'Ciężar zawsze dzieli się idealnie 50% na 50% niezależnie od nachylenia krzywych'
        ],
        correct: 0,
        explanation: 'Gdy popyt jest mniej elastyczny niż podaż, kupujący trudno rezygnują z towaru, więc sprzedawcy przerzucają większość podatku pośredniego w cenę detaliczną.'
      },
      {
        category: 'Podatki pośrednie i bezpośrednie',
        source: 'A.B. Atkinson, J.E. Stiglitz, Lectures on Public Economics',
        q: 'Dlaczego podatki pośrednie (jak jednolita stawka VAT) określa się w ekonomii jako regresywne względem bieżącego dochodu?',
        options: [
          'Gospodarstwa o niższych dochodach wydają na bieżącą konsumpcję większą część swojego dochodu niż osoby najzamożniejsze',
          'Stawka podatku VAT automatycznie rośnie wraz z pensją kupującego przy kasie',
          'Osoby o wysokich dochodach są ustawowo zwolnione z płacenia akcyzy i VAT',
          'Podatki pośrednie pobierane są tylko od osób bezrobotnych'
        ],
        correct: 0,
        explanation: 'Skoro uboższe gospodarstwa konsumują niemal 100% dochodu, a bogatsze znaczną część oszczędzają, udział zapłaconego VAT w dochodzie maleje wraz ze wzrostem zamożności.'
      },
      {
        category: 'Podatki pośrednie i bezpośrednie',
        source: 'Ordynacja podatkowa / P.A. Samuelson, Ekonomia',
        q: 'Który zestaw zawiera WYŁĄCZNIE podatki bezpośrednie obowiązujące w polskim systemie podatkowym?',
        options: [
          'PIT (podatek dochodowy od osób fizycznych), CIT (od osób prawnych) oraz podatek od nieruchomości',
          'VAT, akcyza na energię elektryczną oraz podatek od gier',
          'Cło importowe, podatek od towarów i usług (VAT) oraz opłata paliwowa',
          'Akcyza od alkoholu, PIT oraz podatek od cukru'
        ],
        correct: 0,
        explanation: 'PIT, CIT i podatek od nieruchomości są nakładane bezpośrednio na dochód lub majątek konkretnego podatnika, bez pośrednictwa ceny sprzedaży.'
      },
      {
        category: 'Podatki pośrednie i bezpośrednie',
        source: 'A. Laffer / J.E. Stiglitz, Ekonomia sektora publicznego',
        q: 'Co opisuje krzywa Laffera w polityce fiskalnej?',
        options: [
          'Zależność między stawką podatkową a wpływami budżetowymi — powyżej optymalnej stawki dalsze podnoszenie podatków zmniejsza wpływy przez spadek bazy podatkowej',
          'Odwrotną zależność między stopą bezrobocia a tempem wzrostu płac nominalnych',
          'Relację między podażą pieniądza M3 a kursem walutowym w krótkim okresie',
          'Spadek krańcowej użyteczności konsumpcji wraz ze wzrostem liczby posiadanych dóbr'
        ],
        correct: 0,
        explanation: 'Zbyt wysokie opodatkowanie zniechęca do pracy i inwestycji oraz wypycha aktywność do szarej strefy, przez co wpływy państwa zaczynają spadać.'
      },
      {
        category: 'Podatki pośrednie i bezpośrednie',
        source: 'N.G. Mankiw, Mikroekonomia — Koszty opodatkowania',
        q: 'Czym jest tzw. zbędna strata społeczna (deadweight loss, DWL) wywołana wprowadzeniem podatku pośredniego?',
        options: [
          'Utratą nadwyżki konsumenta i producenta wynikającą z transakcji, do których nie doszło przez klin podatkowy',
          'Kwotą podatku, która bezpośrednio zasiliła budżet państwa na budowę dróg',
          'Zyskiem ekstraordynaryjnym przedsiębiorstw eksportowych',
          'Kosztem druku formularzy deklaracji podatkowych w urzędzie skarbowym'
        ],
        correct: 0,
        explanation: 'Podatek podnosi cenę dla kupującego i obniża cenę netto sprzedawcy, eliminując część wzajemnie korzystnych transakcji na rynku.'
      },
      {
        category: 'Popyt, podaż i równowaga rynkowa',
        source: 'N.G. Mankiw, Zasady ekonomii — Popyt i podaż',
        q: 'Co wydarzy się na rynku kawy ziarnistej, jeśli cena herbaty (dobra substytucyjnego) gwałtownie wzrośnie, ceteris paribus?',
        options: [
          'Krzywa popytu na kawę przesunie się w prawo, podnosząc zarówno cenę równowagi, jak i ilość sprzedawanej kawy',
          'Nastąpi jedynie ruch w dół wzdłuż dotychczasowej krzywej popytu na kawę',
          'Krzywa podaży kawy przesunie się w lewo z powodu mniejszej liczby konsumentów',
          'Cena równowagi kawy spadnie poniżej kosztów produkcji'
        ],
        correct: 0,
        explanation: 'Wzrost ceny substytutu (herbaty) skłania część konsumentów do przejścia na kawę przy każdej jej cenie — cała krzywa popytu D przesuwa się w prawo.'
      },
      {
        category: 'Elastyczność cenowa i przychód całkowity',
        source: 'H.R. Varian, Mikroekonomia. Kurs średni',
        q: 'Jeśli cenowa elastyczność popytu na bilety koncertowe wynosi Ed = -1,8, to obniżka ceny biletu o 10% spowoduje:',
        options: [
          'Wzrost liczby sprzedanych biletów o 18% oraz wzrost przychodu całkowitego organizatora',
          'Spadek liczby sprzedanych biletów o 18% oraz spadek przychodu całkowitego',
          'Wzrost liczby sprzedanych biletów o 1,8% oraz spadek przychodu całkowitego',
          'Brak jakiejkolwiek zmiany przychodu całkowitego organizatora'
        ],
        correct: 0,
        explanation: 'Przy popycie elastycznym (|Ed| > 1) procentowy wzrost wielkości popytu (18%) przewyższa procentową obniżkę ceny (10%), więc przychód TR = P × Q rośnie.'
      },
      {
        category: 'Inflacja i polityka pieniężna NBP',
        source: 'F.S. Mishkin, Ekonomika pieniądza, bankowości i rynków finansowych; NBP',
        q: 'W jaki główny sposób podwyżka stopy referencyjnej banku centralnego oddziałuje na inflację w gospodarce?',
        options: [
          'Zwiększa koszt kredytu i atrakcyjność oszczędzania, hamując popyt konsumpcyjny oraz inwestycyjny w gospodarce',
          'Bezpośrednio obniża stawki podatku VAT na żywność i paliwa w ciągu 24 godzin',
          'Zwiększa podaż pieniądza gotówkowego w obiegu poprzez skup obligacji skarbowych',
          'Gwarantuje natychmiastowy wzrost płac realnych w sektorze publicznym'
        ],
        correct: 0,
        explanation: 'Wyższe stopy procentowe chłodzą akcję kredytową, umacniają walutę krajową i ograniczają presję popytową, co w horyzoncie kilku kwartałów obniża inflację.'
      },
      {
        category: 'PKB i cykl koniunkturalny',
        source: 'O. Blanchard, Makroekonomia; GUS — Rachunki narodowe',
        q: 'Która z poniższych transakcji JEST wliczana do bieżącego Produktu Krajowego Brutto (PKB) Polski?',
        options: [
          'Zakup nowego samochodu wyprodukowanego w fabryce w Tychach w bieżącym roku',
          'Zakup 8-letniego używanego auta od sąsiada na umowę kupna-sprzedaży',
          'Wypłata emerytury lub świadczenia socjalnego z budżetu państwa',
          'Zakup akcji spółki na Giełdzie Papierów Wartościowych w Warszawie'
        ],
        correct: 0,
        explanation: 'PKB mierzy wartość rynkową dóbr i usług finalnych wytworzonych w danym okresie. Towary używane, transfery socjalne i obrót papierami wartościowymi nie tworzą nowej produkcji.'
      },
      {
        category: 'Struktury rynkowe i monopol',
        source: 'H.R. Varian, Mikroekonomia; J. Tirole, The Theory of Industrial Organization',
        q: 'Jaki warunek maksymalizacji zysku spełnia przedsiębiorstwo posiadające władzę monopolistyczną?',
        options: [
          'Zrównuje przychód krańcowy z kosztem krańcowym (MR = MC), a cenę ustala powyżej MC na podstawie krzywej popytu',
          'Ustala cenę dokładnie na poziomie najniższego kosztu stałego (P = AFC)',
          'Produkuje do momentu, w którym przychód całkowity spada do zera',
          'Zawsze przyjmuje cenę rynkową jako daną i nie ma wpływu na podaż'
        ],
        correct: 0,
        explanation: 'Monopolista ogranicza podaż do poziomu MR = MC, a następnie odczytuje wyższą cenę z krzywej popytu (P > MR = MC), generując zysk ekonomiczny i stratę dobrobytu.'
      },
      {
        category: 'Rynek pracy i bezrobocie',
        source: 'O. Blanchard, Makroekonomia; Eurostat Labour Force Survey',
        q: 'Czym charakteryzuje się bezrobocie strukturalne w odróżnieniu od bezrobocia frykcyjnego?',
        options: [
          'Wynika z trwałego niedopasowania kwalifikacji lub lokalizacji pracowników do zmieniającej się struktury popytu na pracę',
          'Trwa zaledwie kilka dni i dotyczy osób dobrowolnie zmieniających jedno biuro na drugie',
          'Występuje wyłącznie w rolnictwie w okresie zimowym',
          'Znika automatycznie po każdym jednorazowym dodruku pieniądza'
        ],
        correct: 0,
        explanation: 'Bezrobocie strukturalne pojawia się, gdy automatyzacja lub zmiany branżowe sprawiają, że umiejętności bezrobotnych nie odpowiadają wolnym miejscom pracy.'
      },
      {
        category: 'Koszty produkcji i optimum przedsiębiorstwa',
        source: 'H.R. Varian, Mikroekonomia; D. Begg — Koszty i podaż firmy',
        q: 'W punkcie minimum przeciętnego kosztu całkowitego (ATC) krzywa kosztu krańcowego (MC):',
        options: [
          'Przecina krzywą ATC od dołu (MC = ATC)',
          'Osiąga wartość ujemną i spada poniżej osi poziomej',
          'Jest zawsze równa kosztowi stałemu przeciętnemu (MC = AFC)',
          'Zrównuje się z ceną maksymalną ustaloną przez urząd antymonopolowy'
        ],
        correct: 0,
        explanation: 'Dopóki koszt kolejnej sztuki (MC) jest niższy od średniej (ATC), średnia spada; gdy MC > ATC, średnia rośnie — stąd przecięcie dokładnie w minimum ATC.'
      },
      {
        category: 'Koszty produkcji i optimum przedsiębiorstwa',
        source: 'N.G. Mankiw, Mikroekonomia — Decyzje o zamknięciu firmy',
        q: 'Kiedy konkurencyjne przedsiębiorstwo powinno natychmiast zawiesić produkcję w krótkim okresie?',
        options: [
          'Gdy cena rynkowa spada poniżej minimum przeciętnego kosztu zmiennego (P < min AVC)',
          'Gdy zysk ekonomiczny wynosi zero (P = ATC), mimo że firma pokrywa wszystkie koszty alternatywne',
          'Gdy koszt stały (FC) jest większy od zera w pierwszym miesiącu działalności',
          'Gdy przychód krańcowy jest równy kosztowi krańcowemu (MR = MC)'
        ],
        correct: 0,
        explanation: 'Koszty stałe są w krótkim okresie kosztami utopionymi. Jeśli cena nie pokrywa nawet kosztów zmiennych (P < AVC), każda wyprodukowana sztuka powiększa stratę.'
      },
      {
        category: 'Teoria wyboru konsumenta',
        source: 'H.R. Varian, Mikroekonomia — Preferencje i ograniczenie budżetowe',
        q: 'Jaki warunek spełnia optymalny koszyk dwóch dóbr X i Y wybrany przez konsumenta przy rozwiązaniu wewnętrznym?',
        options: [
          'Krańcowa stopa substytucji równa się stosunkowi cen obu dóbr (MRSxy = Px / Py)',
          'Konsument wydaje cały dochód wyłącznie na dobro o wyższej cenie jednostkowej',
          'Użyteczność całkowita jest równa zeru przy maksymalnym dochodzie',
          'Cena dobra X musi być równa cenie dobra Y niezależnie od preferencji'
        ],
        correct: 0,
        explanation: 'W optimum krzywa obojętności jest styczna do linii budżetowej: subiektywna skłonność do wymiany dóbr (MRS) zrównuje się z rynkową relacją cen Px/Py.'
      },
      {
        category: 'Teoria gier i oligopol',
        source: 'R. Gibbons, Game Theory for Applied Economists; J. Nash',
        q: 'Czym jest równowaga Nasha w niekooperacyjnej grze strategicznej?',
        options: [
          'Układem strategii, w którym żaden gracz nie może poprawić swojej wypłaty poprzez jednostronną zmianę własnej decyzji',
          'Sytuacją, w której suma wypłat wszystkich graczy jest zawsze równa zeru',
          'Zmową cenową kartelu zatwierdzoną przez sąd gospodarczy',
          'Strategią, która gwarantuje najwyższą możliwą wypłatę niezależnie od ruchów rywali'
        ],
        correct: 0,
        explanation: 'W równowadze Nasha strategia każdego gracza jest najlepszą odpowiedzią na strategie pozostałych uczestników gry, więc nikt nie ma bodźca do wyłamania się w pojedynkę.'
      },
      {
        category: 'Oligopol Cournota i Bertranda',
        source: 'J. Tirole, The Theory of Industrial Organization',
        q: 'Co przewiduje klasyczny paradoks Bertranda w duopolu oferującym jednorodny produkt bez ograniczeń mocy produkcyjnych?',
        options: [
          'Konkurencja cenowa zbija cenę rynkową aż do poziomu kosztu krańcowego (P = MC) i zerowego zysku ekonomicznego',
          'Obie firmy ustalają cenę monopolową bez jakiegokolwiek porozumienia',
          'Każda firma produkuje dokładnie połowę podaży doskonałej konkurencji przy cenie równej kosztom stałym',
          'Cena rynkowa rośnie w nieskończoność wraz ze wzrostem liczby klientów'
        ],
        correct: 0,
        explanation: 'Przy jednorodnym produkcie minimalnie niższa cena przejmuje cały rynek, więc firmy podcinają ceny aż do granicy opłacalności P = MC.'
      },
      {
        category: 'Handel międzynarodowy i przewaga komparatywna',
        source: 'D. Ricardo; P. Krugman, M. Obstfeld, Ekonomia międzynarodowa',
        q: 'Zgodnie z teorią przewagi komparatywnej Davida Ricarda dwa kraje mogą odnieść obopólne korzyści z handlu nawet wtedy, gdy:',
        options: [
          'Jeden z krajów ma przewagę absolutną w produkcji wszystkich dóbr, ale różnią się ich koszty alternatywne',
          'Oba kraje mają identyczne koszty alternatywne produkcji każdego towaru',
          'Jeden z krajów całkowicie zakaże importu i wprowadzi cła zaporowe',
          'Kurs walutowy jest na stałe zamrożony bez możliwości wymiany towarów'
        ],
        correct: 0,
        explanation: 'O specjalizacji decyduje niższy koszt alternatywny (przewaga komparatywna), a nie niższy koszt absolutny nakładów pracy.'
      },
      {
        category: 'Pieniądz i system bankowy',
        source: 'F.S. Mishkin, Ekonomika pieniądza; NBP — Podaż pieniądza',
        q: 'Jak zmieni się maksymalny teoretyczny mnożnik kreacji pieniądza depozytowego, jeśli bank centralny obniży stopę rezerwy obowiązkowej z 10% do 5%?',
        options: [
          'Wzrośnie dwukrotnie — z 10 do 20 (przy założeniu braku odpływu gotówki poza sektor bankowy)',
          'Spadnie o połowę — z 10 do 5',
          'Pozostanie bez zmian na poziomie 1,0',
          'Stanie się ujemny z powodu spadku płynności banków komercyjnych'
        ],
        correct: 0,
        explanation: 'Prosty mnożnik kreacji depozytów wynosi m = 1 / r. Spadek stopy rezerwy obowiązkowej r z 0,10 do 0,05 zwiększa mnożnik z 10 do 20.'
      },
      {
        category: 'Krzywa Phillipsa i oczekiwania inflacyjne',
        source: 'O. Blanchard, Makroekonomia; M. Friedman, E. Phelps',
        q: 'Jaki kształt ma długookresowa krzywa Phillipsa (LRPC) uwzględniająca oczekiwania inflacyjne?',
        options: [
          'Jest pionowa na poziomie naturalnej stopy bezrobocia (NAIRU) — w długim okresie nie ma wymienności między inflacją a bezrobociem',
          'Jest idealnie pozioma na poziomie zerowej inflacji niezależnie od podaży pieniądza',
          'Opadająca w prawo z nachyleniem -45° w każdym horyzoncie czasowym',
          'Wznosząca się w górę powyżej 50% stopy bezrobocia'
        ],
        correct: 0,
        explanation: 'Gdy oczekiwania inflacyjne dostosują się do rzeczywistej inflacji, bezrobocie wraca do stopy naturalnej NAIRU, a próby jej zaniżania generują jedynie wyższą inflację.'
      },
      {
        category: 'Kursy walutowe i bilans płatniczy',
        source: 'P. Krugman, M. Obstfeld, Ekonomia międzynarodowa; NBP',
        q: 'Jak deprecjacja złotego (wzrost kursu EUR/PLN z 4,20 do 4,60) wpływa w krótkim okresie na polski handel zagraniczny, ceteris paribus?',
        options: [
          'Poprawia konkurencyjność cenową polskiego eksportu za granicą i podraża import do Polski',
          'Obniża ceny towarów importowanych ze strefy euro w polskich sklepach',
          'Uniemożliwia polskim eksporterom wymianę walut obcych w bankach komercyjnych',
          'Automatycznie zeruje deficyt budżetu państwa w ciągu jednego miesiąca'
        ],
        correct: 0,
        explanation: 'Słabsza waluta krajowa oznacza, że zagraniczny odbiorca płaci mniej w euro za polskie towary, natomiast za import płacimy więcej w złotych.'
      },
      {
        category: 'Efekty zewnętrzne i dobra publiczne',
        source: 'J.E. Stiglitz, Ekonomia sektora publicznego; R. Coase',
        q: 'Jakie dwie cechy definiują czyste dobro publiczne (np. obrona narodowa lub latarnia morska)?',
        options: [
          'Brak rywalizacji w konsumpcji oraz brak możliwości wykluczenia z konsumpcji',
          'Wysoka cena rynkowa oraz wyłączna produkcja przez prywatne monopole',
          'Ograniczona podaż surowca oraz pełna wyłączność patentowa',
          'Konieczność zakupu biletu wstępu i wyczerpywanie się zasobu po każdym użyciu'
        ],
        correct: 0,
        explanation: 'Korzystanie z czystego dobra publicznego przez kolejną osobę nie zmniejsza jego dostępności dla innych (brak rywalizacji) i nie da się nikogo odciąć od dostępu (brak wykluczenia).'
      },
      {
        category: 'Ekonomia behawioralna',
        source: 'D. Kahneman, A. Tversky — Teoria perspektywy (Prospect Theory)',
        q: 'Na czym polega awersja do straty (loss aversion) opisana w teorii perspektywy Kahnemana i Tversky’ego?',
        options: [
          'Psychologiczna dotkliwość straty określonej kwoty jest mniej więcej dwukrotnie silniejsza niż satysfakcja z zysku tej samej wielkości',
          'Inwestorzy zawsze wybierają aktywa o najwyższej zmienności bez względu na ryzyko',
          'Konsumenci ignorują wszelkie spadki wartości portfela poniżej punktu odniesienia',
          'Ludzie oceniają prawdopodobieństwa wyłącznie zgodnie z aksjomatami von Neumanna-Morgensterna'
        ],
        correct: 0,
        explanation: 'Funkcja wartości w teorii perspektywy jest znacznie bardziej stroma w dziedzinie strat niż zysków względem punktu odniesienia.'
      }
    ];

    function buildTopicTailoredQuestions(topic, count) {
      const cleanTopic = String(topic || 'Mikro i makroekonomia').trim();
      const normTopic = normalizeTopicSlug(cleanTopic);
      const priorityCategories = Object.entries(quizWeaknessHistory)
        .filter(([, st]) => (Number(st?.debt) || 0) > 0)
        .sort((a, b) => (Number(b[1]?.debt) || 0) - (Number(a[1]?.debt) || 0))
        .map(([cat]) => cat);

      const keywords = normTopic.split(' ').filter((w) => w.length >= 3);
      const scoredBank = SCIENTIFIC_ECON_BANK.map((item) => {
        const hay = normalizeTopicSlug(`${item.category} ${item.q} ${item.explanation}`);
        let score = 0;
        keywords.forEach((kw) => {
          if (hay.includes(kw)) score += 3;
          else if (kw.length >= 5 && hay.includes(kw.slice(0, 5))) score += 2;
        });
        if (priorityCategories.includes(item.category)) score += 2;
        return { item, score };
      });

      const strongMatches = scoredBank
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.item);

      const result = [];
      strongMatches.forEach((item) => {
        if (result.length < count) {
          result.push({ ...item, options: [...item.options] });
        }
      });

      const shuffledRest = [...SCIENTIFIC_ECON_BANK]
        .filter((item) => !result.some((r) => r.q === item.q))
        .sort((a, b) => {
          const aWeak = priorityCategories.includes(a.category) ? 1 : 0;
          const bWeak = priorityCategories.includes(b.category) ? 1 : 0;
          if (aWeak !== bWeak) return bWeak - aWeak;
          return Math.random() - 0.5;
        });

      for (const item of shuffledRest) {
        if (result.length >= count) break;
        result.push({ ...item, options: [...item.options] });
      }

      while (result.length < count && SCIENTIFIC_ECON_BANK.length > 0) {
        const base = SCIENTIFIC_ECON_BANK[result.length % SCIENTIFIC_ECON_BANK.length];
        result.push({ ...base, options: [...base.options] });
      }

      return result.slice(0, count).map((qObj) => {
        const indexedOpts = qObj.options.map((text, idx) => ({ text, isCorrect: idx === qObj.correct }));
        for (let i = indexedOpts.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [indexedOpts[i], indexedOpts[j]] = [indexedOpts[j], indexedOpts[i]];
        }
        return {
          category: qObj.category || cleanTopic,
          source: qObj.source || 'Literatura ekonomiczna (Mankiw, Varian, Blanchard, NBP)',
          q: qObj.q,
          options: indexedOpts.map((o) => o.text),
          correct: indexedOpts.findIndex((o) => o.isCorrect),
          explanation: qObj.explanation
        };
      });
    }

    function buildFallbackQuizForTopic(topic, count) {
      return buildTopicTailoredQuestions(topic, count);
    }

    async function fetchScientificQuizFromGemini(topic, count, requirementsText) {
      const apiKey = typeof __gemini_api_key !== 'undefined' ? __gemini_api_key : '';
      const uploadedInlinePart = getRequirementsImageInlinePart();
      const hasUploadedImage = Boolean(uploadedInlinePart && String(activeQuizData.requirementsImageMimeType || '').startsWith('image/'));

      const weakAreas = Object.entries(quizWeaknessHistory)
        .filter(([, st]) => (Number(st?.debt) || 0) > 0)
        .sort((a, b) => (Number(b[1]?.debt) || 0) - (Number(a[1]?.debt) || 0))
        .slice(0, 3)
        .map(([cat]) => cat);

      const weakInstruction = weakAreas.length > 0
        ? `Wpleć też pytania utrwalające z tych wcześniejszych trudnych działów użytkownika: ${weakAreas.join(', ')}.`
        : '';
      const reqInstruction = requirementsText
        ? `BEZWZGLĘDNIE PRZECZYTAJ I PRZEANALIZUJ TREŚĆ PLIKU UŻYTKOWNIKA (${activeQuizData.requirementsFileName || 'plik wymagań'}) oraz załączone materiały wizualne/PDF. Ułóż pytania ściśle oparte na konkretnych zadaniach, wzorach, danych liczbowych, wykresach i poleceniach z tego pliku:\n"""\n${requirementsText.slice(0, 3500)}\n"""`
        : '';
      const wantsVisual = shouldTopicUseVisualStimulus(topic, requirementsText);
      const archetype = detectNonlinearChartArchetype(topic, requirementsText);
      const desiredChartsCount = !wantsVisual || hasUploadedImage
        ? 0
        : (count >= 12 ? 3 : (count >= 7 ? 2 : 1));
      const visualInstruction = hasUploadedImage
        ? `WAŻNE — UŻYTKOWNIK PRZESŁAŁ WŁASNY OBRAZ / WYKRES Z ZADANIEM:
1. Dokładnie odczytaj z załączonego obrazu wszystkie osie, krzywe, parabole, punkty, liczby, pola (np. A, B, C, D) i polecenia.
2. Oznacz pytania odwołujące się do tego obrazu polem "usesVisual": true i sprawdź w nich faktyczne wartości widoczne na obrazie gracza.
3. Ustaw "visualSpec.useUploadedImage" na true oraz "visualSpec.needed" na true, a w "visualSpec.caption" opisz krótko, co należy odczytać z przesłanego przez gracza obrazu.`
        : wantsVisual
          ? `WAŻNE — ZADANIA OPARTE NA OBRAZACH / WYKRESACH (DOBÓR KRZYWYCH + STREFY/PUNKTY A, B, C, D + WIELE WYKRESÓW PRZY WIĘKSZEJ LICZBIE ZADAŃ):
Nie narzucaj z góry prostych ani sztywnego szablonu. Przeanalizuj treść tematu "${topic}" oraz pliku gracza i świadomie dobierz typ krzywych (parabole, krzywe w kształcie litery U, krzywe wypukłe, krzywe nieliniowe, przesunięcia krzywych lub proste — zależnie od logiki zadania) tak, aby kształt krzywej miał realne znaczenie dla rozwiązania!
Wykryty kontekst analityczny: ${archetype.curveMeaning}
Liczba pytań w zestawie wynosi ${count}, więc zaprojektuj ${desiredChartsCount} różne wykresy w tablicy "visualSpecs" (Wykres #1, Wykres #2, ...), aby różne grupy zadań mogły bazować na różnych wykresach, punktach odniesienia (P1/P2/P3, Q1/Q2/Q3, E1/E2/E3) lub strefach [A/B/C/D]!
1. W "visualSpecs" zwróć ${desiredChartsCount} obiektów { "title", "caption", "imagePrompt" } — każdy z innym układem/punktami/strefami w ramach tematu "${topic}".
2. WZROGAUJ RÓWNIEŻ ZADANIA ZE STREFAMI I PUNKTAMI OZNACZONYMI LITERAMI (np. [A], [B], [C], [D], [E]):
   - Gdy temat dotyczy dobrobytu, podatków, monopolu, utargu całkowitego TR = P×Q, kosztu całkowitego TC, zysku ekonomicznego lub równowagi, zaznacz na wykresie wyraźne cieniowane obszary/trójkąty/prostokąty lub punkty charakterystyczne i oznacz je literami A, B, C, D, E!
   - W "imagePrompt" opisz dokładnie po angielsku kształt krzywych, wartości na osiach oraz które konkretne strefy/punkty mają etykiety A, B, C, D, E.
3. DODAWALNIE POZWALAJ GENEROWAĆ ZADANIA Z KILKOMA PUNKTAMI ODNIESIENIA NA TYM SAMYM WYKRESIE (np. E1, E2, E3 albo P1, P2, P3 / Q1, Q2, Q3), aby pytania mogły porównywać wartości, przesunięcia lub nachylenia między kilkoma konkretnymi punktami na rysunku.
4. W polach "q" pytań odwołujących się do konkretnego wykresu wyraźnie wskazuj numer wykresu (np. "Na Wykresie #1...", "Na Wykresie #2...") i ustawiaj "usesVisual": true oraz "chartIndex" (0, 1, ...).`
          : `Jeśli wykres nie jest konieczny, ustaw "visualSpec.needed" na false, "visualSpec.useUploadedImage" na false oraz "visualSpecs" jako pustą tablicę [].`;

      const prompt = `Jesteś egzaminatorem akademickim układającym wymagający zestaw na kolokwium z ekonomii.
Wygeneruj dokładnie ${count} merytorycznych, praktycznych pytań testowych (A-D, po polsku) na temat: "${topic}".
Wymagania krytyczne:
1. Każde pytanie musi sprawdzać realne zrozumienie mechanizmu, obliczenia, analizę przypadku lub interpretację wykresu/wskaźnika z zakresu "${topic}" oraz dostarczonego pliku wymagań — tak jak na prawdziwym kolokwium uniwersyteckim (SGH, UW, UE).
2. Jeśli gracz załączył plik (tekst, PDF lub obraz), MUSISZ bazować na jego faktycznej treści, przykładach i danych, a nie ignorować go ogólnikami.
3. ZAKAZ tworzenia ogólnikowych, pustych pytań typu „Które stwierdzenie opisuje zjawisko X?” albo wklejania samej nazwy tematu w cudzysłowie bez konkretnego problemu ekonomicznego.
4. Oprzyj pytania na rzetelnych źródłach naukowych i instytucjonalnych (Mankiw, Varian, Blanchard, Samuelson, Stiglitz, Mishkin, Krugman, NBP, GUS, Eurostat) lub na załączonym pliku gracza.
${weakInstruction}
${reqInstruction}
${visualInstruction}
Zwróć wyłącznie obiekt JSON o polach:
- "visualSpec": obiekt { "needed": boolean, "useUploadedImage": boolean, "title": string, "caption": string, "imagePrompt": string }
- "visualSpecs": tablica ${desiredChartsCount} obiektów { "title": string, "caption": string, "imagePrompt": string }
- "questions": tablica ${count} obiektów o polach:
  - "category": nazwa konkretnego zagadnienia w ramach "${topic}"
  - "source": konkretne źródło naukowe lub nazwa pliku gracza
  - "usesVisual": boolean (true jeśli pytanie każe odczytać dane z załączonego lub wygenerowanego wykresu/obrazu)
  - "chartIndex": integer (indeks wykresu 0..${Math.max(0, desiredChartsCount - 1)})
  - "q": konkretna treść pytania kolokwialnego (z liczbami, warunkami lub odniesieniem do wykresu)
  - "options": tablica 4 wiarygodnych dystraktorów/odpowiedzi tekstowych
  - "correct": indeks poprawnej odpowiedzi (0, 1, 2 lub 3)
  - "explanation": konkretne wyjaśnienie krok po kroku z punkowym pazurem (2-3 zdania).`;

      const userParts = [{ text: prompt }];
      if (uploadedInlinePart) {
        userParts.push(uploadedInlinePart);
      }

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: userParts }],
          tools: uploadedInlinePart ? [] : [{ google_search: {} }],
          generationConfig: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: 'OBJECT',
              properties: {
                visualSpec: {
                  type: 'OBJECT',
                  properties: {
                    needed: { type: 'BOOLEAN' },
                    useUploadedImage: { type: 'BOOLEAN' },
                    title: { type: 'STRING' },
                    caption: { type: 'STRING' },
                    imagePrompt: { type: 'STRING' }
                  },
                  required: ['needed', 'useUploadedImage', 'title', 'caption', 'imagePrompt']
                },
                visualSpecs: {
                  type: 'ARRAY',
                  items: {
                    type: 'OBJECT',
                    properties: {
                      title: { type: 'STRING' },
                      caption: { type: 'STRING' },
                      imagePrompt: { type: 'STRING' }
                    },
                    required: ['title', 'caption', 'imagePrompt']
                  }
                },
                questions: {
                  type: 'ARRAY',
                  items: {
                    type: 'OBJECT',
                    properties: {
                      category: { type: 'STRING' },
                      source: { type: 'STRING' },
                      usesVisual: { type: 'BOOLEAN' },
                      chartIndex: { type: 'INTEGER' },
                      q: { type: 'STRING' },
                      options: { type: 'ARRAY', items: { type: 'STRING' } },
                      correct: { type: 'INTEGER' },
                      explanation: { type: 'STRING' }
                    },
                    required: ['category', 'source', 'q', 'options', 'correct', 'explanation']
                  }
                }
              },
              required: ['visualSpec', 'visualSpecs', 'questions']
            }
          }
        })
      });

      if (!res.ok) return null;
      const data = await res.json();
      const rawJson = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
      const parsed = safeJsonParse(rawJson, null);
      if (!parsed) return null;
      const rawQuestions = Array.isArray(parsed) ? parsed : parsed?.questions;
      if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) return null;

      const cleaned = rawQuestions
        .filter((item) => item && typeof item.q === 'string' && Array.isArray(item.options) && item.options.length >= 4)
        .slice(0, count)
        .map((item) => ({
          category: String(item.category || topic).trim(),
          source: String(item.source || activeQuizData.requirementsFileName || 'Literatura naukowa / NBP / Eurostat').trim(),
          usesVisual: Boolean(item.usesVisual),
          chartIndex: Math.max(0, Number(item.chartIndex) || 0),
          q: String(item.q).replace(/^\[?Kontekst:[^\]]*\]?\s*/i, '').trim(),
          options: item.options.slice(0, 4).map((o) => String(o).trim()),
          correct: Math.max(0, Math.min(3, Number(item.correct) || 0)),
          explanation: String(item.explanation || '').trim()
        }));

      if (cleaned.length < count) {
        const extra = buildTopicTailoredQuestions(topic, count - cleaned.length);
        cleaned.push(...extra);
      }

      let visualStimulus = null;
      let visualStimuli = [];
      const spec = parsed?.visualSpec;
      const specsList = Array.isArray(parsed?.visualSpecs) && parsed.visualSpecs.length > 0
        ? parsed.visualSpecs.slice(0, Math.max(1, desiredChartsCount))
        : (spec?.needed || wantsVisual
          ? [{
              title: spec?.title || `📈 WYKRES DO ANALIZY: ${topic.toUpperCase()}`,
              caption: spec?.caption || 'Odczytaj wartości z wykresu i odpowiedz na pytania poniżej.',
              imagePrompt: spec?.imagePrompt || ''
            }]
          : []);

      if (hasUploadedImage) {
        visualStimulus = {
          title: spec?.title || `🖼️ OBRAZ Z PLIKU GRACZA: ${activeQuizData.requirementsFileName || topic}`,
          caption: spec?.caption || 'Przeanalizuj załączony przez Ciebie obraz/wykres i odpowiedz na pytania poniżej.',
          imageUrl: activeQuizData.requirementsImageDataUrl,
          svgHtml: ''
        };
        visualStimuli = [visualStimulus];
      } else if ((wantsVisual || spec?.needed) && specsList.length > 0) {
        const builtCharts = await Promise.all(
          specsList.map(async (sItem, idx) => {
            const imgUrl = await generateEconomicChartImageWithAi(topic, sItem?.imagePrompt || '');
            return {
              title: sItem?.title || `📈 WYKRES #${idx + 1}: ${topic.toUpperCase()}`,
              caption: sItem?.caption || 'Odczytaj wartości i oznaczenia z wykresu.',
              imageUrl: imgUrl,
              svgHtml: imgUrl ? '' : buildOfflineEconomicChartSvg(`${topic} #${idx + 1}`)
            };
          })
        );
        visualStimuli = builtCharts;
        visualStimulus = builtCharts[0] || null;
      }

      return { questions: cleaned, visualStimulus, visualStimuli };
    }

    function clearPreviousQuizState() {
      Object.keys(selectedQuizAnswers).forEach((k) => delete selectedQuizAnswers[k]);
      Object.keys(confirmedQuizAnswers).forEach((k) => delete confirmedQuizAnswers[k]);
      currentQuizStepIndex = 0;
      activeQuizData.questions = [];
      activeQuizData.visualStimulus = null;
      activeQuizData.visualStimuli = [];
      renderVisualStimulusContainer('quiz', null, false);

      const oldList = document.getElementById('quizQuestionsList');
      if (oldList && oldList.parentNode) {
        const freshList = oldList.cloneNode(false);
        oldList.parentNode.replaceChild(freshList, oldList);
      }

      const reviewPanel = document.getElementById('quizReviewPanel');
      const reviewDetails = document.getElementById('quizReviewDetailsList');
      const validationNotice = document.getElementById('quizValidationNotice');
      if (reviewPanel) reviewPanel.classList.add('hidden');
      if (reviewDetails) reviewDetails.replaceChildren();
      if (validationNotice) validationNotice.textContent = '';
    }

    function updateQuizAnsweredCounter() {
      const counterEl = document.getElementById('quizAnsweredCounter');
      if (!counterEl) return;
      const total = activeQuizData.questions.length;
      const confirmed = Object.keys(confirmedQuizAnswers).length;
      const currentNum = total > 0 ? Math.min(total, currentQuizStepIndex + 1) : 0;
      counterEl.textContent = `Pytanie: ${currentNum}/${total} · Zatwierdzone: ${confirmed}/${total}`;

      const prevBtn = document.getElementById('btnPrevTopicQuizQuestion');
      const submitBtn = document.getElementById('btnSubmitTopicQuiz');
      if (prevBtn) {
        prevBtn.disabled = total === 0 || currentQuizStepIndex <= 0;
        prevBtn.classList.toggle('opacity-40', prevBtn.disabled);
        prevBtn.classList.toggle('cursor-not-allowed', prevBtn.disabled);
      }
      if (submitBtn && total > 0) {
        submitBtn.textContent = currentQuizStepIndex >= total - 1
          ? '✔ ZATWIERDŹ I ZAKOŃCZ'
          : '✔ ZATWIERDŹ PYTANIE ▶';
      }
    }

    function goToPreviousQuizQuestion() {
      if (currentQuizStepIndex <= 0) return;
      playBlip();
      currentQuizStepIndex -= 1;
      const validationNotice = document.getElementById('quizValidationNotice');
      if (validationNotice) validationNotice.textContent = '';
      renderQuizQuestions();
    }
    window.goToPreviousQuizQuestion = goToPreviousQuizQuestion;

    function jumpToQuizQuestion(idx) {
      const total = activeQuizData.questions.length;
      if (idx < 0 || idx >= total) return;
      playBlip();
      currentQuizStepIndex = idx;
      const validationNotice = document.getElementById('quizValidationNotice');
      if (validationNotice) validationNotice.textContent = '';
      renderQuizQuestions();
    }
    window.jumpToQuizQuestion = jumpToQuizQuestion;

    function renderQuizQuestions() {
      const container = document.getElementById('quizQuestionsList');
      if (!container) return;
      container.replaceChildren();

      const total = activeQuizData.questions.length;
      if (total === 0) {
        updateQuizAnsweredCounter();
        return;
      }

      if (currentQuizStepIndex < 0) currentQuizStepIndex = 0;
      if (currentQuizStepIndex >= total) currentQuizStepIndex = total - 1;

      const qIdx = currentQuizStepIndex;
      const item = activeQuizData.questions[qIdx];
      const letters = ['A', 'B', 'C', 'D'];

      const stepperBar = document.createElement('div');
      stepperBar.className = 'flex flex-wrap items-center gap-1.5 pb-1';
      for (let i = 0; i < total; i++) {
        const isCurrent = i === qIdx;
        const isConfirmed = typeof confirmedQuizAnswers[i] === 'number';
        const isPicked = typeof selectedQuizAnswers[i] === 'number';
        const stepBtn = document.createElement('button');
        stepBtn.type = 'button';
        stepBtn.textContent = `${i + 1}`;
        stepBtn.title = `Przejdź do pytania ${i + 1}`;
        if (isCurrent) {
          stepBtn.className = 'pixel-btn w-7 h-7 rounded font-pixel text-[8px] bg-[#48cae4] text-[#0b0d12] border-[#48cae4] active';
        } else if (isConfirmed) {
          stepBtn.className = 'pixel-btn w-7 h-7 rounded font-pixel text-[8px] bg-[#162920] text-[#4ade80] border-[#4ade80]/70';
        } else if (isPicked) {
          stepBtn.className = 'pixel-btn w-7 h-7 rounded font-pixel text-[8px] bg-[#2a2515] text-[#facc15] border-[#facc15]/60';
        } else {
          stepBtn.className = 'pixel-btn w-7 h-7 rounded font-pixel text-[8px] bg-[#141923] text-slate-400 border-slate-700';
        }
        stepBtn.addEventListener('click', () => jumpToQuizQuestion(i));
        stepperBar.appendChild(stepBtn);
      }
      container.appendChild(stepperBar);

      const card = document.createElement('div');
      card.className = 'pixel-inset p-3.5 rounded border-2 border-[#48cae4]/50 flex flex-col gap-2.5';

      const header = document.createElement('div');
      header.className = 'flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400';
      const chartBadge = item.usesVisual
        ? `<span class="px-1.5 py-0.5 rounded bg-[#162838] border border-[#48cae4]/60 text-[#48cae4] font-semibold">📈 WYKRES #${(Number(item.chartIndex) || 0) + 1}</span>`
        : '';
      const confirmedBadge = typeof confirmedQuizAnswers[qIdx] === 'number'
        ? `<span class="px-1.5 py-0.5 rounded bg-[#14241e] border border-[#4ade80]/60 text-[#4ade80] font-semibold">✔ ZATWIERDZONE</span>`
        : '';
      header.innerHTML = `<span class="font-bold text-[#facc15]">PYTANIE ${qIdx + 1}/${total} · ${escapeHtml(item.category || activeQuizData.topic)}</span><div class="flex items-center gap-1.5">${confirmedBadge}${chartBadge}<span>${escapeHtml(item.source || '')}</span></div>`;
      card.appendChild(header);

      const qTitle = document.createElement('div');
      qTitle.className = 'text-xs sm:text-sm text-white font-semibold leading-relaxed';
      qTitle.textContent = item.q;
      card.appendChild(qTitle);

      const optsGrid = document.createElement('div');
      optsGrid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1';

      item.options.slice(0, 4).forEach((optText, optIdx) => {
        const isSelected = selectedQuizAnswers[qIdx] === optIdx;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = isSelected
          ? 'pixel-btn p-2.5 rounded text-left text-[11px] bg-[#243246] border-[#48cae4] text-white font-semibold active'
          : 'pixel-btn p-2.5 rounded text-left text-[11px] bg-[#141923] border-slate-700 text-slate-200 hover:border-slate-500';
        btn.innerHTML = `<strong class="text-[#facc15] mr-1.5">${letters[optIdx]}.</strong>${escapeHtml(optText)}`;
        btn.addEventListener('click', () => {
          playBlip();
          selectedQuizAnswers[qIdx] = optIdx;
          const noticeEl = document.getElementById('quizValidationNotice');
          if (noticeEl) noticeEl.textContent = '';
          renderQuizQuestions();
        });
        optsGrid.appendChild(btn);
      });

      card.appendChild(optsGrid);
      container.appendChild(card);

      updateQuizAnsweredCounter();
    }

    async function handleGenerateTopicQuiz(event) {
      if (event) event.preventDefault();
      playBlip();

      const topicInput = document.getElementById('quizTopicInput');
      const genBtn = document.getElementById('btnGenerateTopicQuiz');
      const rawTopic = topicInput ? topicInput.value.trim() : '';
      const topic = rawTopic || 'Mikro i makroekonomia';
      recordStudiedTopic(topic);
      const count = getClampedQuizQuestionCount();

      activeQuizData.generationId++;
      const currentToken = activeQuizData.generationId;
      activeQuizData.topic = topic;

      clearPreviousQuizState();

      const badge = document.getElementById('quizTopicBadge');
      if (badge) badge.textContent = `TEMAT: ${topic.toUpperCase()}`;

      const validationNotice = document.getElementById('quizValidationNotice');
      const wantsVisual = shouldTopicUseVisualStimulus(topic, activeQuizData.requirementsText);
      if (wantsVisual) {
        renderVisualStimulusContainer('quiz', null, true);
      }
      if (validationNotice) {
        validationNotice.textContent = wantsVisual
          ? `Generuję wykres/ilustrację oraz ${count} pytań do odczytu z działu: „${topic}”...`
          : `Układam ${count} ostrych pytań kolokwialnych z działu: „${topic}”...`;
      }
      if (genBtn) genBtn.disabled = true;

      let generatedPayload = null;
      let dynamicMentorIntro = null;
      try {
        const [quizRes, mentorRes] = await Promise.all([
          fetchScientificQuizFromGemini(topic, count, activeQuizData.requirementsText),
          fetchDynamicMentorLine(
            `Użytkownik właśnie wygenerował test składający się z ${count} pytań na temat: "${topic}"${wantsVisual ? ' wraz z wykresem/obrazem do odczytania' : ''}. Rzuć zadziorną, krótką punk-rockową zachętę do rozwiązania testu.`,
            `Nowy test na warsztacie (${count} pytań): „${topic}”. Pokaż, jak rozkładasz ten temat!`
          )
        ]);
        generatedPayload = quizRes;
        dynamicMentorIntro = mentorRes;
      } catch (e) {
        generatedPayload = null;
      }

      if (currentToken !== activeQuizData.generationId) {
        if (genBtn) genBtn.disabled = false;
        return;
      }

      if (genBtn) genBtn.disabled = false;

      if (generatedPayload && Array.isArray(generatedPayload.questions) && generatedPayload.questions.length > 0) {
        activeQuizData.questions = generatedPayload.questions;
        activeQuizData.visualStimulus = generatedPayload.visualStimulus || null;
        activeQuizData.visualStimuli = Array.isArray(generatedPayload.visualStimuli) && generatedPayload.visualStimuli.length > 0
          ? generatedPayload.visualStimuli
          : (activeQuizData.visualStimulus ? [activeQuizData.visualStimulus] : []);
      } else {
        activeQuizData.questions = buildFallbackQuizForTopic(topic, count);
        if (activeQuizData.requirementsImageDataUrl && String(activeQuizData.requirementsImageMimeType || '').startsWith('image/')) {
          activeQuizData.visualStimulus = {
            title: `🖼️ OBRAZ Z PLIKU GRACZA: ${activeQuizData.requirementsFileName || topic}`,
            caption: 'Odczytaj dane i krzywe bezpośrednio z przesłanego obrazu.',
            imageUrl: activeQuizData.requirementsImageDataUrl,
            svgHtml: ''
          };
          activeQuizData.visualStimuli = [activeQuizData.visualStimulus];
        } else if (wantsVisual) {
          const chartCount = count >= 12 ? 3 : (count >= 7 ? 2 : 1);
          activeQuizData.visualStimuli = Array.from({ length: chartCount }, (_, idx) => ({
            title: `📈 WYKRES #${idx + 1}: ${topic.toUpperCase()}`,
            caption: 'Przeanalizuj kształt krzywej, oznaczone punkty oraz strefy [A–D] dla zadań powiązanych z tym wykresem.',
            imageUrl: '',
            svgHtml: buildOfflineEconomicChartSvg(`${topic} #${idx + 1}`)
          }));
          activeQuizData.visualStimulus = activeQuizData.visualStimuli[0] || null;
        }
      }

      if (activeQuizData.visualStimuli && activeQuizData.visualStimuli.length > 0) {
        renderVisualStimulusContainer('quiz', activeQuizData.visualStimuli, false);
      } else {
        renderVisualStimulusContainer('quiz', activeQuizData.visualStimulus, false);
      }

      if (validationNotice) validationNotice.textContent = '';
      renderQuizQuestions();
      triggerMentorReaction('talk', dynamicMentorIntro || `Nowy test gotowy (${count} pytań): „${topic}”. Pokaż, na co Cię stać!`, { showBubble: true });
    }
    window.handleGenerateTopicQuiz = handleGenerateTopicQuiz;

    function resetTopicQuiz() {
      playBlip();
      Object.keys(selectedQuizAnswers).forEach((k) => delete selectedQuizAnswers[k]);
      Object.keys(confirmedQuizAnswers).forEach((k) => delete confirmedQuizAnswers[k]);
      currentQuizStepIndex = 0;
      const reviewPanel = document.getElementById('quizReviewPanel');
      const noticeEl = document.getElementById('quizValidationNotice');
      if (reviewPanel) reviewPanel.classList.add('hidden');
      if (noticeEl) noticeEl.textContent = '';
      renderQuizQuestions();
    }
    window.resetTopicQuiz = resetTopicQuiz;

    function submitTopicQuiz() {
      const total = activeQuizData.questions.length;
      if (total === 0) return;

      const noticeEl = document.getElementById('quizValidationNotice');
      const qIdx = currentQuizStepIndex;

      if (typeof selectedQuizAnswers[qIdx] !== 'number') {
        playError();
        if (noticeEl) {
          noticeEl.textContent = `Zaznacz odpowiedź w pytaniu ${qIdx + 1}, zanim je zatwierdzisz!`;
        }
        return;
      }

      confirmedQuizAnswers[qIdx] = selectedQuizAnswers[qIdx];

      if (qIdx < total - 1) {
        playBlip();
        currentQuizStepIndex = qIdx + 1;
        if (noticeEl) {
          noticeEl.textContent = `Pytanie ${qIdx + 1} zatwierdzone! Przechodzisz do pytania ${currentQuizStepIndex + 1}/${total}.`;
        }
        renderQuizQuestions();
        return;
      }

      const missingNums = [];
      for (let i = 0; i < total; i++) {
        if (typeof confirmedQuizAnswers[i] !== 'number') {
          missingNums.push(i + 1);
        }
      }

      if (missingNums.length > 0) {
        playError();
        currentQuizStepIndex = missingNums[0] - 1;
        renderQuizQuestions();
        if (noticeEl) {
          noticeEl.textContent = `Zatwierdź jeszcze pytania: ${missingNums.join(', ')} przed zakończeniem quizu.`;
        }
        return;
      }

      if (noticeEl) noticeEl.textContent = '';
      let score = 0;
      const letters = ['A', 'B', 'C', 'D'];
      const detailsList = document.getElementById('quizReviewDetailsList');
      if (detailsList) detailsList.replaceChildren();

      activeQuizData.questions.forEach((item, idx) => {
        const picked = confirmedQuizAnswers[idx];
        const isCorrect = picked === item.correct;
        const cat = item.category || activeQuizData.topic;

        if (!quizWeaknessHistory[cat]) {
          quizWeaknessHistory[cat] = { wrongCount: 0, rightCount: 0, debt: 0 };
        }

        if (isCorrect) {
          score++;
          quizWeaknessHistory[cat].rightCount++;
          quizWeaknessHistory[cat].debt = Math.max(0, (quizWeaknessHistory[cat].debt || 0) - 1);
        } else {
          quizWeaknessHistory[cat].wrongCount++;
          quizWeaknessHistory[cat].debt = (quizWeaknessHistory[cat].debt || 0) + 1;
        }

        if (detailsList) {
          const row = document.createElement('div');
          row.className = isCorrect
            ? 'p-2.5 rounded bg-[#14241e] border border-[#4ade80]/50 text-[11px] leading-relaxed'
            : 'p-2.5 rounded bg-[#2a171c] border border-[#e04848]/60 text-[11px] leading-relaxed';

          const statusTag = isCorrect
            ? '<span class="text-[#4ade80] font-bold">✔ POPRAWNIE</span>'
            : '<span class="text-[#e04848] font-bold">✖ BŁĘDNIE</span>';
          row.innerHTML = `
            <div class="flex flex-wrap justify-between gap-1 mb-1">
              <strong class="text-white">Pyt. ${idx + 1}: ${escapeHtml(cat)}</strong>
              ${statusTag}
            </div>
            <div class="text-slate-200 mb-1">${escapeHtml(item.q)}</div>
            <div class="text-slate-300">Twoja odp.: <strong class="${isCorrect ? 'text-[#4ade80]' : 'text-[#e04848]'}">${letters[picked]}. ${escapeHtml(item.options[picked])}</strong>${isCorrect ? '' : ` | Poprawna: <strong class="text-[#4ade80]">${letters[item.correct]}. ${escapeHtml(item.options[item.correct])}</strong>`}</div>
            <div class="text-slate-400 mt-1">💡 ${escapeHtml(item.explanation || '')}</div>
          `;
          detailsList.appendChild(row);
        }
      });

      saveQuizWeaknessHistory();
      updateWeaknessTrackerUI();

      const prevLvlInfo = getLevelInfo(mentorState.xp);
      const earnedXp = score * 10;
      mentorState.xp += earnedXp;
      mentorState.correctAnswers += score;
      if (score >= Math.ceil(total * 0.7)) {
        mentorState.flirtRewards = (mentorState.flirtRewards || 0) + 1;
        setMentorVibeSafe(mentorState.vibe + 8);
      }
      const nextLvlInfo = getLevelInfo(mentorState.xp);

      updateHudUI();
      scheduleCloudSync();

      const summaryEl = document.getElementById('quizReviewScoreSummary');
      if (summaryEl) {
        summaryEl.textContent = `Wynik: ${score}/${total} (${Math.round((score / total) * 100)}%) · +${earnedXp} XP`;
      }
      const reviewPanel = document.getElementById('quizReviewPanel');
      if (reviewPanel) reviewPanel.classList.remove('hidden');

      if (nextLvlInfo.level > prevLvlInfo.level) {
        celebrateLevelUpWithAi(nextLvlInfo, earnedXp, `quiz ${score}/${total} z tematu ${activeQuizData.topic}`);
      } else if (score >= Math.ceil(total * 0.7)) {
        triggerSmirkCelebration(`Wynik ${score}/${total}! Zgarniasz +${earnedXp} XP i żeton flirtu!`);
      } else {
        playError();
        triggerMentorReaction('focus', `Wynik ${score}/${total}. Sprawdź panel poprawek niżej — zapamiętałem słabsze obszary do powtórki.`, { showBubble: true });
      }
    }
    window.submitTopicQuiz = submitTopicQuiz;

    // =========================================================================
    // 6.5 PRACTICAL TASKS (CALCULATIONS & CASE STUDIES + ENTER SUBMIT)
    // =========================================================================
    const activePracticalTask = {
      topic: '',
      title: '',
      statement: '',
      hint: '',
      modelSolution: '',
      keyAnswerSummary: '',
      visualStimulus: null,
      generationId: 0
    };

    let currentQuizSubMode = 'closed';

    function switchQuizSubMode(mode) {
      playBlip();
      currentQuizSubMode = mode === 'practical' ? 'practical' : 'closed';
      const closedPanel = document.getElementById('quizClosedPanel');
      const practicalPanel = document.getElementById('quizPracticalPanel');
      const btnClosed = document.getElementById('btnQuizModeClosed');
      const btnPractical = document.getElementById('btnQuizModePractical');

      if (closedPanel) closedPanel.classList.toggle('hidden', currentQuizSubMode !== 'closed');
      if (practicalPanel) practicalPanel.classList.toggle('hidden', currentQuizSubMode !== 'practical');

      if (btnClosed) {
        btnClosed.className = currentQuizSubMode === 'closed'
          ? 'pixel-btn px-2.5 py-1.5 rounded font-pixel text-[8px] bg-[#48cae4] text-[#0b0d12] active'
          : 'pixel-btn px-2.5 py-1.5 rounded font-pixel text-[8px] bg-[#252b38] text-slate-300';
      }
      if (btnPractical) {
        btnPractical.className = currentQuizSubMode === 'practical'
          ? 'pixel-btn px-2.5 py-1.5 rounded font-pixel text-[8px] bg-[#f472b6] text-[#0b0d12] active'
          : 'pixel-btn px-2.5 py-1.5 rounded font-pixel text-[8px] bg-[#252b38] text-slate-300';
      }
    }
    window.switchQuizSubMode = switchQuizSubMode;

    function buildOfflinePracticalTask(topic) {
      const clean = String(topic || 'Równowaga rynkowa').trim();
      const norm = normalizeTopicSlug(clean);
      if (norm.includes('elastycz')) {
        return {
          title: 'Elastyczność cenowa popytu i przychód całkowity',
          statement: 'Cena biletu na undergroundowy koncert wzrosła z 50 PLN do 60 PLN (+20%). W rezultacie liczba sprzedanych biletów spadła z 400 szt. do 280 szt. (-30%).\n1) Oblicz cenową elastyczność popytu (Ed).\n2) Określ, czy popyt jest elastyczny, czy nieelastyczny.\n3) Porównaj przychód całkowity (TR) przed podwyżką i po podwyżce.',
          hint: 'Wzór: Ed = (%ΔQ) / (%ΔP) oraz TR = P × Q.',
          keyAnswerSummary: 'Ed = -1,5 (popyt elastyczny); TR przed = 20 000 PLN, TR po = 16 800 PLN (spadek o 3 200 PLN).',
          modelSolution: '1) %ΔP = (60-50)/50 = +20%. %ΔQ = (280-400)/400 = -30%. Zatem Ed = -30% / 20% = -1,5.\n2) Ponieważ |Ed| = 1,5 > 1, popyt jest elastyczny cenowo.\n3) TR0 = 50 × 400 = 20 000 PLN; TR1 = 60 × 280 = 16 800 PLN. Przychód spadł o 3 200 PLN.'
        };
      }
      if (norm.includes('podat') || norm.includes('vat') || norm.includes('akcyz')) {
        return {
          title: 'Klin podatkowy i przerzucanie podatku pośredniego',
          statement: 'Rynkowa cena netto produktu wynosi 100 PLN. Rząd wprowadza podatek VAT 23%.\n1) Oblicz cenę brutto dla konsumenta.\n2) Wyjaśnij, dlaczego przy nieelastycznym popycie większość ciężaru podatkowego spada na nabywcę.\n3) Podaj nazwę straty dobrobytu spowodowanej zmniejszeniem liczby transakcji.',
          hint: 'Cena brutto = P_netto × 1,23. Pomyśl o trójkącie Harbergera (DWL).',
          keyAnswerSummary: 'Cena brutto = 123 PLN; nabywca ma niewielkie możliwości substytucji; strata to DWL (zbędna strata społeczna).',
          modelSolution: '1) Cena brutto = 100 × 1,23 = 123 PLN (kwota podatku = 23 PLN).\n2) Gdy popyt jest nieelastyczny, konsumenci słabo ograniczają zakupy mimo wyższej ceny, więc sprzedawca przerzuca większą część podatku w cenę detaliczną.\n3) Ta utrata korzyści z niedoszłych transakcji to zbędna strata społeczna (deadweight loss, DWL).'
        };
      }
      return {
        title: `Równowaga rynkowa: ${clean}`,
        statement: 'Na rynku podziemnych winyli funkcje popytu i podaży mają postać:\nQd = 200 - 2P\nQs = 20 + P\n1) Oblicz cenę równowagi (P*) oraz ilość równowagi (Q*).\n2) Co wydarzy się na rynku (niedobór czy nadwyżka i o ile sztuk), jeśli cena zostanie odgórnie ustalona na poziomie P = 40 PLN?',
        hint: 'Przyrównaj Qd = Qs, aby wyznaczyć P*, a następnie podstaw P = 40 do obu równań.',
        keyAnswerSummary: 'P* = 60 PLN, Q* = 80 szt.; przy P = 40 PLN wystąpi niedobór 60 szt. (Qd=120, Qs=60).',
        modelSolution: '1) 200 - 2P = 20 + P → 180 = 3P → P* = 60 PLN. Podstawiając: Q* = 20 + 60 = 80 szt.\n2) Dla P = 40: Qd = 200 - 80 = 120 szt., Qs = 20 + 40 = 60 szt. Ponieważ Qd > Qs, na rynku powstaje niedobór wynoszący 60 sztuk.'
      };
    }

    async function handleGeneratePracticalTask(event) {
      if (event) event.preventDefault();
      playBlip();

      const topicInput = document.getElementById('practicalTopicInput');
      const genBtn = document.getElementById('btnGeneratePracticalTask');
      const rawTopic = topicInput ? topicInput.value.trim() : '';
      const topic = rawTopic || 'Równowaga rynkowa i elastyczność';
      recordStudiedTopic(topic);

      activePracticalTask.generationId++;
      const currentGen = activePracticalTask.generationId;
      activePracticalTask.topic = topic;

      const card = document.getElementById('practicalTaskCard');
      const titleEl = document.getElementById('practicalTaskTitle');
      const stmtEl = document.getElementById('practicalTaskStatement');
      const hintEl = document.getElementById('practicalTaskHint');
      const feedbackBox = document.getElementById('practicalFeedbackBox');
      const ansInput = document.getElementById('practicalUserAnswerInput');

      if (feedbackBox) feedbackBox.classList.add('hidden');
      if (ansInput) ansInput.value = '';
      if (card) card.classList.remove('hidden');
      if (titleEl) titleEl.textContent = `GENERUJĘ ZADANIE: ${topic.toUpperCase()}...`;
      if (stmtEl) stmtEl.textContent = 'Trwa układanie treści zadania praktycznego i wzorcowego rozwiązania...';
      if (hintEl) hintEl.textContent = '';
      if (genBtn) genBtn.disabled = true;

      const wantsVisual = shouldTopicUseVisualStimulus(topic, activeQuizData.requirementsText);
      const uploadedInlinePart = getRequirementsImageInlinePart();
      const hasUploadedImage = Boolean(uploadedInlinePart && String(activeQuizData.requirementsImageMimeType || '').startsWith('image/'));
      if (wantsVisual) {
        renderVisualStimulusContainer('practical', null, true);
      } else {
        renderVisualStimulusContainer('practical', null, false);
      }

      const apiKey = typeof __gemini_api_key !== 'undefined' ? __gemini_api_key : '';
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(apiKey)}`;
      const archetype = detectNonlinearChartArchetype(topic, activeQuizData.requirementsText);
      const visualRule = hasUploadedImage
        ? `UŻYTKOWNIK ZAŁĄCZYŁ OBRAZ/WYKRES (${activeQuizData.requirementsFileName || 'plik'}): oprzyj całe zadanie bezpośrednio na liczbach, krzywych i osiach widocznych na załączonym obrazie. Ustaw visualSpec.needed = true i visualSpec.useUploadedImage = true.`
        : wantsVisual
          ? `Dla zadania praktycznego z działu "${topic}" zaprojektuj WYKRES W "visualSpec" (needed=true, useUploadedImage=false, title, caption, imagePrompt), świadomie dobierając typ krzywych ekonomicznych (nie używaj domyślnie samych prostych linii, jeśli zadanie dotyczy paraboli, krzywych U, wypukłych krzywych obojętności/Lorenza/Phillipsa albo monopolu MR/MC/ATC). Kontekst: ${archetype.curveMeaning}
DODATKOWO:
- Gdy zadanie polega na identyfikacji pól/obszarów lub punktów (np. nadwyżka konsumenta/producenta, DWL, utarg TR, zysk, optimum MR=MC), zaznacz w "imagePrompt" cieniowane strefy i punkty z wyraźnymi wielkimi literami A, B, C, D, E!
- Umieść w "imagePrompt" również kilka konkretnych punktów odniesienia na tym samym wykresie (np. P1, P2, P3 / Q1, Q2, Q3 / E1, E2, E3) z liniami przerywanymi do osi, aby uczeń musiał odczytać i porównać wartości kilku punktów.`
          : `Jeśli wykres nie jest potrzebny, ustaw visualSpec.needed = false i visualSpec.useUploadedImage = false.`;

      const prompt = `${getMentorPersonaPrompt(false)}
Ułóż jedno konkretne, praktyczne zadanie otwarte z ekonomii (obliczeniowe lub case study jak na kolokwium) na temat: "${topic}".
${activeQuizData.requirementsText ? `Uwzględnij treść załączonego pliku (${activeQuizData.requirementsFileName}): ${activeQuizData.requirementsText.slice(0, 2200)}` : ''}
${visualRule}
Zwróć wyłącznie poprawny JSON z polami:
{
  "title": "krótki tytuł zadania",
  "statement": "jasna treść zadania z danymi liczbowymi i 2-3 podpunktami",
  "hint": "krótka podpowiedź (wzór lub wskazówka)",
  "keyAnswerSummary": "skrót poprawnego wyniku liczbowego",
  "modelSolution": "pełne rozwiązanie krok po kroku",
  "visualSpec": { "needed": true/false, "useUploadedImage": true/false, "title": "tytuł wykresu", "caption": "co odczytać", "imagePrompt": "angielski opis wykresu z kształtem krzywych, wartościami osi, strefami A-E i punktami odniesienia P1/P2/P3 lub E1/E2/E3" }
}`;

      const userParts = [{ text: prompt }];
      if (uploadedInlinePart) {
        userParts.push(uploadedInlinePart);
      }

      let taskObj = null;
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: userParts }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });
        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
          const parsed = safeJsonParse(rawText, null);
          if (parsed && parsed.statement) {
            taskObj = parsed;
          }
        }
      } catch (e) {}

      if (currentGen !== activePracticalTask.generationId) return;
      if (genBtn) genBtn.disabled = false;

      if (!taskObj) {
        taskObj = buildOfflinePracticalTask(topic);
      }

      let visualStimulus = null;
      const spec = taskObj.visualSpec;
      if (hasUploadedImage) {
        visualStimulus = {
          title: spec?.title || `🖼️ OBRAZ Z PLIKU GRACZA: ${activeQuizData.requirementsFileName || topic}`,
          caption: spec?.caption || 'Odczytaj wartości z przesłanego obrazu i wpisz obliczenia poniżej.',
          imageUrl: activeQuizData.requirementsImageDataUrl,
          svgHtml: ''
        };
      } else if (wantsVisual || spec?.needed) {
        const imgUrl = await generateEconomicChartImageWithAi(topic, spec?.imagePrompt || '');
        visualStimulus = {
          title: spec?.title || `📈 WYKRES DO ZADANIA: ${topic.toUpperCase()}`,
          caption: spec?.caption || 'Przeanalizuj krzywe i punkty charakterystyczne widoczne na wykresie.',
          imageUrl: imgUrl,
          svgHtml: imgUrl ? '' : buildOfflineEconomicChartSvg(topic)
        };
      }

      activePracticalTask.title = taskObj.title || topic;
      activePracticalTask.statement = taskObj.statement || '';
      activePracticalTask.hint = taskObj.hint || '';
      activePracticalTask.keyAnswerSummary = taskObj.keyAnswerSummary || '';
      activePracticalTask.modelSolution = taskObj.modelSolution || '';
      activePracticalTask.visualStimulus = visualStimulus;

      renderVisualStimulusContainer('practical', visualStimulus, false);

      if (titleEl) titleEl.textContent = activePracticalTask.title;
      if (stmtEl) stmtEl.textContent = activePracticalTask.statement;
      if (hintEl) hintEl.textContent = activePracticalTask.hint ? `💡 Wskazówka: ${activePracticalTask.hint}` : '';

      triggerMentorReaction('talk', `Nowe zadanie praktyczne na blacie: „${activePracticalTask.title}”. Policz i wciśnij Enter!`, { showBubble: true });
    }
    window.handleGeneratePracticalTask = handleGeneratePracticalTask;

    async function handleSubmitPracticalAnswer() {
      const ansInput = document.getElementById('practicalUserAnswerInput');
      const submitBtn = document.getElementById('btnSubmitPracticalAnswer');
      const userAnswer = (ansInput?.value || '').trim();
      if (!activePracticalTask.statement) {
        triggerMentorReaction('talk', 'Najpierw wygeneruj zadanie praktyczne!', { showBubble: true });
        return;
      }
      if (!userAnswer) {
        playError();
        triggerMentorReaction('focus', 'Wpisz swoje obliczenia lub odpowiedź przed zatwierdzeniem!', { showBubble: true });
        return;
      }

      playBlip();
      if (submitBtn) submitBtn.disabled = true;

      const feedbackBox = document.getElementById('practicalFeedbackBox');
      const verdictBadge = document.getElementById('practicalVerdictBadge');
      const mentorComment = document.getElementById('practicalMentorComment');
      const modelSolutionEl = document.getElementById('practicalModelSolution');

      const apiKey = typeof __gemini_api_key !== 'undefined' ? __gemini_api_key : '';
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(apiKey)}`;

      const prompt = `${getMentorPersonaPrompt(false)}
Sprawdź odpowiedź użytkownika na zadanie praktyczne z ekonomii.
TREŚĆ ZADANIA:
${activePracticalTask.statement}

WZORCOWY WYNIK:
${activePracticalTask.keyAnswerSummary}

WZORCOWE ROZWIĄZANIE:
${activePracticalTask.modelSolution}

ODPOWIEDŹ UŻYTKOWNIKA:
${userAnswer}

Oceń szczerze (nie odmawiaj i nie dawaj pustych pochwał) i zwróć wyłącznie JSON:
{
  "scorePct": 0-100,
  "verdictLabel": "krótki status np. POPRAWNIE / CZĘŚCIOWO POPRAWNIE / DO POPRAWY",
  "feedback": "konkretna poprawka w stylu mentora: co jest dobrze, gdzie ewentualny błąd w liczbach lub logice",
  "correctedSolution": "czytelne wzorcowe rozwiązanie krok po kroku"
}`;

      let evalResult = null;
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });
        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
          const parsed = safeJsonParse(rawText, null);
          if (parsed && typeof parsed.scorePct === 'number') {
            evalResult = parsed;
          }
        }
      } catch (e) {}

      if (submitBtn) submitBtn.disabled = false;

      if (!evalResult) {
        evalResult = {
          scorePct: 60,
          verdictLabel: 'SPRAWDZONO OFFLINE',
          feedback: 'Sprawdź poniżej wzorcowe rozwiązanie krok po kroku i porównaj ze swoimi liczbami.',
          correctedSolution: activePracticalTask.modelSolution
        };
      }

      const pct = Math.max(0, Math.min(100, Math.round(evalResult.scorePct)));
      if (feedbackBox) feedbackBox.classList.remove('hidden');
      if (verdictBadge) {
        verdictBadge.textContent = `${evalResult.verdictLabel || 'OCENA'} (${pct}%)`;
        verdictBadge.className = pct >= 75
          ? 'text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-[#4ade80]'
          : pct >= 40
            ? 'text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950 text-[#facc15]'
            : 'text-[10px] font-bold px-2 py-0.5 rounded bg-rose-950 text-[#e04848]';
      }
      if (mentorComment) mentorComment.textContent = evalResult.feedback || '';
      if (modelSolutionEl) modelSolutionEl.textContent = evalResult.correctedSolution || activePracticalTask.modelSolution;

      const prevLvlInfo = getLevelInfo(mentorState.xp);
      let gainedXp = 0;
      if (pct >= 75) {
        gainedXp = 25;
        mentorState.xp += gainedXp;
        mentorState.correctAnswers += 1;
        setMentorVibeSafe(mentorState.vibe + 6);
      } else if (pct >= 40) {
        gainedXp = 10;
        mentorState.xp += gainedXp;
      }
      const nextLvlInfo = getLevelInfo(mentorState.xp);
      updateHudUI();
      scheduleCloudSync();

      if (nextLvlInfo.level > prevLvlInfo.level) {
        celebrateLevelUpWithAi(nextLvlInfo, gainedXp, `zadanie praktyczne: ${activePracticalTask.title} (${pct}%)`);
      } else if (pct >= 75) {
        triggerSmirkCelebration(`Zadanie zaliczone na ${pct}%! +25 XP za solidną robotę.`);
      } else {
        playError();
        triggerMentorReaction('focus', evalResult.feedback || 'Zerknij na poprawkę krok po kroku pod spodem.', { showBubble: true });
      }
    }
    window.handleSubmitPracticalAnswer = handleSubmitPracticalAnswer;

    document.getElementById('practicalUserAnswerInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmitPracticalAnswer();
      }
    });

    // =========================================================================
    // 7. CHAT ENGINE (BACKSTORY + CONVERSATION MEMORY + FORMULA BOARD)
    // =========================================================================
    function hideChatFormulaBoard() {
      const board = document.getElementById('chatFormulaBoard');
      if (board) board.classList.add('hidden');
    }
    window.hideChatFormulaBoard = hideChatFormulaBoard;

    function showChatFormulaBoard(content) {
      const board = document.getElementById('chatFormulaBoard');
      const contentEl = document.getElementById('chatFormulaBoardContent');
      if (!board || !contentEl || !content) return;
      contentEl.textContent = content.trim();
      board.classList.remove('hidden');
    }

    function extractFormulaBoardFromText(rawText) {
      const text = String(rawText || '');
      const match = text.match(/\[\[BOARD\]\]([\s\S]*?)\[\[\/BOARD\]\]/i);
      if (!match) return { cleanReply: text, boardContent: '' };
      return {
        cleanReply: text.replace(match[0], '').trim(),
        boardContent: match[1].trim()
      };
    }

    async function handleEconChatSubmit(event) {
      if (event) event.preventDefault();
      const input = document.getElementById('econChatInput');
      const sendBtn = document.getElementById('btnChatSend');
      const userText = (input?.value || '').trim();
      if (!userText) return;

      playBlip();
      input.value = '';
      appendChatBubble('user', userText);

      // Zapamiętujemy ważniejsze tematy z rozmów gracza
      rememberChatTopic(userText);
      const isEconTopic = isEconomicChatMessage(userText);

      if (sendBtn) sendBtn.disabled = true;

      const apiKey = typeof __gemini_api_key !== 'undefined' ? __gemini_api_key : '';
      const recentHistory = savedChatTranscript
        .slice(-10)
        .map((m) => `${m.sender === 'user' ? 'Gracz' : (animState.gender === 'female' ? 'Nyx' : 'Vex')}: ${m.text}`)
        .join('\n');

      const memoryBlock = savedChatTopics.length > 0
        ? `\nTEMATY, KTÓRE PAMIĘTASZ Z WASZYCH WCZEŚNIEJSZYCH ROZMÓW (możesz czasem naturalnie do nich nawiązać, jeśli pasuje do kontekstu):\n- ${savedChatTopics.slice(0, 6).join('\n- ')}\n`
        : '';

      const modeInstruction = isEconTopic
        ? `Użytkownik pyta teraz o coś związanego z ekonomią/nauką. Odpowiedz konkretnie, z punkowym pazurem i luzem. Jeśli pasuje, na końcu odpowiedzi możesz dodać krótką tablicę ze wzorami w znacznikach [[BOARD]] ... [[/BOARD]].`
        : `Użytkownik prowadzi teraz NORMALNĄ ROZMOWĘ (nie o ekonomii). NIE wyjeżdżaj ze sztywną ekonomią ani wykresami — pogadajcie jak dwoje ludzi z charakterem, budujcie relację, możesz zapytać o coś od siebie albo subtelnie nawiązać do swojego backstory lub wcześniejszych rozmów.`;

      const prompt = `${getMentorPersonaPrompt(!isEconTopic)}
${memoryBlock}
${modeInstruction}

Historia ostatnich wiadomości:
${recentHistory}

Odpowiedz naturalnie na ostatnią wiadomość użytkownika (2-4 zdania, bez etykiety "Vex:" / "Nyx:" na początku).`;

      let replyText = '';
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }]
          })
        });
        if (res.ok) {
          const data = await res.json();
          replyText = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
        }
      } catch (e) {}

      if (!replyText) {
        replyText = animState.gender === 'female'
          ? 'No dobra, teraz mnie zaciekawiłeś. Opowiadaj dalej — nie uciekaj z tematem.'
          : 'Łapię klimat. Rzadko trafia się ktoś, z kim da się normalnie pogadać bez tej całej maski — dawaj dalej.';
      }

      const { cleanReply, boardContent } = extractFormulaBoardFromText(replyText);
      if (boardContent && isEconTopic) showChatFormulaBoard(boardContent);
      appendChatBubble('mentor', cleanReply);
      triggerMentorReaction('talk', cleanReply, { showBubble: true });

      if (sendBtn) sendBtn.disabled = false;
    }
    window.handleEconChatSubmit = handleEconChatSubmit;

    // =========================================================================
    // 8. FLIRT REWARDS, LEVEL-UP & IDLE BANTER
    // =========================================================================
    const FLIRT_LINES = {
      male: [
        'Nawet bank centralny nie ma tak stabilnego kursu jak moje tętno, kiedy dobrze odpowiadasz.',
        'Wchodzisz na ten wykres jak gwiazda rocka na scenę — aż krzywa popytu się rumieni.',
        'Zostawmy na chwilę stopy procentowe... wolę patrzeć, jak zgarniasz kolejne XP.'
      ],
      female: [
        'Nie mów nikomu, ale przy Tobie nawet inflacja przestaje mnie denerwować.',
        'Masz lepsze wyczucie równowagi niż większość ekonomistów po pięciu kawach.',
        'Dobra passa, buntowniku. Kolejny taki wynik i odłożę gitarę tylko dla Ciebie.'
      ]
    };

    function getCurrentFlirtPool() {
      return animState.gender === 'female' ? FLIRT_LINES.female : FLIRT_LINES.male;
    }

    function populateAdminFlirtDropdown() {
      const select = document.getElementById('adminFlirtSelect');
      if (!select) return;
      const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;
      select.replaceChildren();
      const autoOpt = document.createElement('option');
      autoOpt.value = '';
      autoOpt.textContent = t.adminAutoOption;
      select.appendChild(autoOpt);

      getCurrentFlirtPool().forEach((line, idx) => {
        const opt = document.createElement('option');
        opt.value = String(idx);
        opt.textContent = line.slice(0, 68);
        select.appendChild(opt);
      });
    }

    function triggerFlirtReward(options = {}) {
      if (!options.bypassAdmin && mentorState.flirtLocked) {
        playError();
        triggerMentorReaction('focus', 'Przycisk FLIRT jest obecnie zablokowany.', { showBubble: true });
        return;
      }
      if (!options.bypassAdmin && (Number(mentorState.flirtRewards) || 0) <= 0) {
        playError();
        triggerMentorReaction('focus', 'Brak żetonów FLIRT! Zdobądź minimum 70% w quizie, żeby odblokować kolejny.', { showBubble: true });
        return;
      }

      if (!options.bypassAdmin) {
        mentorState.flirtRewards = Math.max(0, (mentorState.flirtRewards || 0) - 1);
      }

      const pool = getCurrentFlirtPool();
      const chosenLine = typeof options.lineText === 'string' && options.lineText
        ? options.lineText
        : pool[Math.floor(Math.random() * pool.length)];

      setMentorVibeSafe(mentorState.vibe + 5);
      updateHudUI();
      scheduleCloudSync();
      appendChatBubble('mentor', chosenLine);
      triggerSmirkCelebration(chosenLine);
    }
    window.triggerFlirtReward = triggerFlirtReward;

    async function celebrateLevelUpWithAi(levelInfo, gainedXp, reasonText) {
      playSuccess();
      const fallback = `AWANS NA LVL ${levelInfo.level} (${levelInfo.title})! +${gainedXp} XP za ${reasonText}.`;
      const dynamicLine = await fetchDynamicMentorLine(
        `Użytkownik właśnie awansował na poziom ${levelInfo.level} (${levelInfo.title}), zdobywając +${gainedXp} XP za: ${reasonText}. Złóż mu krótkie, zadziorne punk-rockowe gratulacje.`,
        fallback
      );
      appendChatBubble('mentor', dynamicLine);
      triggerSmirkCelebration(dynamicLine);
    }

    let idleBanterTimerId = null;
    let idleBanterIntervalMs = 150000;
    let idleBanterEnabled = true;

    function syncAdminIdleToggleButtonUI() {
      const btn = document.getElementById('btnAdminToggleIdle');
      const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;
      if (!btn) return;
      btn.textContent = idleBanterEnabled ? t.adminIdleOn : t.adminIdleOff;
      btn.className = idleBanterEnabled
        ? 'pixel-btn bg-[#162920] border-[#4ade80]/70 text-[#4ade80] font-pixel text-[7px] px-2 py-1 rounded'
        : 'pixel-btn bg-[#2a171c] border-[#e04848]/70 text-[#e04848] font-pixel text-[7px] px-2 py-1 rounded';
    }

    function restartIdleBanterTimer() {
      if (idleBanterTimerId) {
        clearInterval(idleBanterTimerId);
        idleBanterTimerId = null;
      }
      if (!idleBanterEnabled) return;
      idleBanterTimerId = setInterval(() => {
        const pool = getCurrentFlirtPool();
        const msg = pool[Math.floor(Math.random() * pool.length)];
        triggerMentorReaction('talk', msg, { showBubble: true });
      }, idleBanterIntervalMs);
    }

    function adminToggleIdleBanter() {
      playBlip();
      idleBanterEnabled = !idleBanterEnabled;
      syncAdminIdleToggleButtonUI();
      restartIdleBanterTimer();
    }
    window.adminToggleIdleBanter = adminToggleIdleBanter;

    function adminApplyIdleInterval() {
      playBlip();
      const val = Math.max(5, Number(document.getElementById('adminIdleIntervalValue')?.value || 150));
      const unit = document.getElementById('adminIdleIntervalUnit')?.value || 'sec';
      idleBanterIntervalMs = unit === 'min' ? val * 60000 : val * 1000;
      restartIdleBanterTimer();
    }
    window.adminApplyIdleInterval = adminApplyIdleInterval;

    // =========================================================================
    // 9. ADMIN PANEL, SOUNDTRACK & FONT COLOR
    // =========================================================================
    function toggleAdminPanel() {
      const panel = document.getElementById('adminFlirtPanel');
      if (panel) panel.classList.toggle('hidden');
    }
    window.toggleAdminPanel = toggleAdminPanel;

    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
        e.preventDefault();
        toggleAdminPanel();
      }
    });

    function adminSendFlirt() {
      const select = document.getElementById('adminFlirtSelect');
      const idxStr = select ? select.value : '';
      const pool = getCurrentFlirtPool();
      const lineText = idxStr !== '' && pool[Number(idxStr)] ? pool[Number(idxStr)] : '';
      triggerFlirtReward({ bypassAdmin: true, lineText });
    }
    window.adminSendFlirt = adminSendFlirt;

    function adminAddTokenAndVibe() {
      playSuccess();
      mentorState.flirtRewards = (mentorState.flirtRewards || 0) + 1;
      setMentorVibeSafe(mentorState.vibe + 5);
      updateHudUI();
      scheduleCloudSync();
    }
    window.adminAddTokenAndVibe = adminAddTokenAndVibe;

    function adminRemoveThreeFlirt() {
      playBlip();
      setMentorVibeSafe(mentorState.vibe - 3);
      updateHudUI();
      scheduleCloudSync();
    }
    window.adminRemoveThreeFlirt = adminRemoveThreeFlirt;

    function adminToggleFlirtLock() {
      playBlip();
      mentorState.flirtLocked = !mentorState.flirtLocked;
      const btn = document.getElementById('btnAdminToggleFlirtLock');
      const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;
      if (btn) btn.textContent = mentorState.flirtLocked ? t.adminUnlockFlirt : t.adminLockFlirt;
      updateHudUI();
      scheduleCloudSync();
    }
    window.adminToggleFlirtLock = adminToggleFlirtLock;

    function adminAdjustHearts(delta) {
      playBlip();
      mentorState.lives = Math.max(0, Math.min(mentorState.maxLives, (mentorState.lives || 0) + delta));
      updateHudUI();
      scheduleCloudSync();
    }
    window.adminAdjustHearts = adminAdjustHearts;

    function adminAdjustXp(delta) {
      playBlip();
      const prevInfo = getLevelInfo(mentorState.xp);
      mentorState.xp = Math.max(0, (mentorState.xp || 0) + delta);
      const nextInfo = getLevelInfo(mentorState.xp);
      updateHudUI();
      scheduleCloudSync();
      if (nextInfo.level > prevInfo.level) {
        celebrateLevelUpWithAi(nextInfo, delta, 'test administratora');
      }
    }
    window.adminAdjustXp = adminAdjustXp;

    function applyAdminCustomFontColor(hexColor) {
      const styleTag = document.getElementById('adminCustomFontColorStyle');
      const previewEl = document.getElementById('adminFontColorPreview');
      if (!styleTag) return;
      if (!hexColor) {
        styleTag.textContent = '';
        if (previewEl) previewEl.textContent = (UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl).adminFontBaseWord;
        return;
      }
      styleTag.textContent = `body, p, span, div, h1, h2, h3, label, button, input, textarea { color: ${hexColor} !important; }`;
      if (previewEl) previewEl.textContent = hexColor.toUpperCase();
    }
    window.applyAdminCustomFontColor = applyAdminCustomFontColor;

    function resetAdminCustomFontColor() {
      playBlip();
      applyAdminCustomFontColor('');
    }
    window.resetAdminCustomFontColor = resetAdminCustomFontColor;

    let isSoundtrackPanelCollapsed = false;
    function toggleSoundtrackPanel() {
      playBlip();
      isSoundtrackPanelCollapsed = !isSoundtrackPanelCollapsed;
      const body = document.getElementById('soundtrackPanelBody');
      const btn = document.getElementById('btnToggleSoundtrackPanel');
      const t = UI_TRANSLATIONS[currentAppLang] || UI_TRANSLATIONS.pl;
      if (body) body.classList.toggle('hidden', isSoundtrackPanelCollapsed);
      if (btn) btn.textContent = isSoundtrackPanelCollapsed ? t.expandShort : t.collapseShort;
    }
    window.toggleSoundtrackPanel = toggleSoundtrackPanel;

    function loadSoundtrackFile(event) {
      const file = event?.target?.files?.[0];
      const audioEl = document.getElementById('customSoundtrackAudio');
      const titleEl = document.getElementById('soundtrackTitleLabel');
      if (!file || !audioEl) return;
      const objUrl = URL.createObjectURL(file);
      audioEl.src = objUrl;
      if (titleEl) titleEl.textContent = `🎵 ${file.name}`;
      audioEl.play().catch(() => {});
      playBlip();
    }
    window.loadSoundtrackFile = loadSoundtrackFile;

    // =========================================================================
    // 10. CLOUD / LOCAL STORAGE SAVE & EXPORT
    // =========================================================================
    let cloudSyncDebounceId = null;

    function buildSavePayload() {
      return {
        version: 1,
        savedAt: new Date().toISOString(),
        lang: currentAppLang,
        gender: animState.gender,
        mentorState: { ...mentorState },
        weaknessHistory: { ...quizWeaknessHistory },
        chat: savedChatTranscript.slice(-60),
        chatTopics: savedChatTopics.slice(0, 12)
      };
    }

    function saveProgressNow() {
      const statusEl = document.getElementById('cloudSyncStatus');
      try {
        const payload = buildSavePayload();
        localStorage.setItem(LOCAL_SAVE_KEY, JSON.stringify(payload));
        if (statusEl) statusEl.textContent = `Zapisano lokalnie: ${new Date().toLocaleTimeString('pl-PL')}`;
      } catch (e) {
        if (statusEl) statusEl.textContent = 'Błąd zapisu lokalnego.';
      }
    }
    window.saveProgressNow = saveProgressNow;

    function scheduleCloudSync() {
      if (cloudSyncDebounceId) clearTimeout(cloudSyncDebounceId);
      cloudSyncDebounceId = setTimeout(() => {
        saveProgressNow();
      }, 600);
    }

    function refreshProgressFromCloud() {
      const statusEl = document.getElementById('cloudSyncStatus');
      try {
        const raw = localStorage.getItem(LOCAL_SAVE_KEY);
        if (!raw) {
          if (statusEl) statusEl.textContent = 'Brak zapisanego stanu.';
          return;
        }
        const data = safeJsonParse(raw, null);
        if (!data || typeof data !== 'object') return;
        if (data.lang && UI_TRANSLATIONS[data.lang]) currentAppLang = data.lang;
        if (data.gender === 'female' || data.gender === 'male') animState.gender = data.gender;
        if (data.mentorState && typeof data.mentorState === 'object') {
          Object.assign(mentorState, data.mentorState);
        }
        if (data.weaknessHistory && typeof data.weaknessHistory === 'object') {
          quizWeaknessHistory = data.weaknessHistory;
          saveQuizWeaknessHistory();
        }
        if (Array.isArray(data.chat)) {
          savedChatTranscript.length = 0;
          const container = document.getElementById('econChatMessages');
          if (container) container.replaceChildren();
          data.chat.slice(-40).forEach((m) => {
            if (!m || !m.text) return;
            const cleanText = String(m.text).trim();
            const normalizedSender = m.sender === 'user' ? 'user' : 'mentor';
            savedChatTranscript.push({ sender: normalizedSender, text: cleanText, ts: m.ts || Date.now() });
            renderSingleChatBubbleToDom(normalizedSender, cleanText);
          });
        }
        if (Array.isArray(data.chatTopics)) {
          savedChatTopics.length = 0;
          savedChatTopics.push(...data.chatTopics.filter((t) => typeof t === 'string').slice(0, 12));
        }
        applyAppLanguageUI(currentAppLang);
        syncPlayerNameInputs();
        updateWeaknessTrackerUI();
        if (statusEl) statusEl.textContent = 'Odświeżono zapis!';
      } catch (e) {
        if (statusEl) statusEl.textContent = 'Nie udało się wczytać zapisu.';
      }
    }
    window.refreshProgressFromCloud = refreshProgressFromCloud;

    function downloadProgressJson() {
      playBlip();
      const payload = buildSavePayload();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'punkecon-save.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
    window.downloadProgressJson = downloadProgressJson;

    document.getElementById('uploadProgressJsonFile')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = safeJsonParse(String(ev.target?.result || '{}'), null);
          if (!parsed) throw new Error('Invalid JSON');
          localStorage.setItem(LOCAL_SAVE_KEY, JSON.stringify(parsed));
          refreshProgressFromCloud();
          playSuccess();
        } catch (err) {
          playError();
        }
      };
      reader.readAsText(file);
    });

    // =========================================================================
    // 11. BOOTSTRAP
    // =========================================================================
    function initPunkEconApp() {
      refreshProgressFromCloud();
      renderThumbnails();
      applyAppLanguageUI(currentAppLang);
      syncPlayerNameInputs();
      updateSupplyDemand();
      updateElasticity();
      drawMacroChart();
      updateWeaknessTrackerUI();
      populateAdminFlirtDropdown();
      syncAdminIdleToggleButtonUI();
      startPortraitAnimationLoop();
      restartIdleBanterTimer();
    }

    initPunkEconApp();
