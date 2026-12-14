import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const STORAGE_KEY = 'topsolitaire-lang';

// Idiomas soportados
// - zh  : Chino simplificado (zh-CN, zh-SG, zh)
// - zh-TW : Chino tradicional (zh-TW, zh-HK, zh-MO)
export const SUPPORTED_LANGS = ['en', 'es', 'fr', 'it', 'pl', 'de', 'zh', 'zh-TW'];

// Metadatos para el selector (bandera + nombre nativo)
export const LANG_META = {
  en: { flag: '🇺🇸', label: 'English' },
  es: { flag: '🇪🇸', label: 'Español' },
  fr: { flag: '🇫🇷', label: 'Français' },
  it: { flag: '🇮🇹', label: 'Italiano' },
  pl: { flag: '🇵🇱', label: 'Polski' },
  de: { flag: '🇩🇪', label: 'Deutsch' },
  zh: { flag: '🇨🇳', label: '简体中文' },
  'zh-TW': { flag: '🇹🇼', label: '繁體中文' },
};

// Mapea un string/código de idioma a uno soportado normalizado (case-insensitive)
export function normalizeLang(lang) {
  if (!lang) return null;
  const match = SUPPORTED_LANGS.find((l) => l.toLowerCase() === lang.toLowerCase());
  return match || null;
}

// Mapea un código de idioma del navegador a uno soportado.
export function resolveLanguage(browserLang) {
  if (!browserLang) return 'en';
  const lower = browserLang.toLowerCase();

  // Chino tradicional
  if (lower.startsWith('zh-tw') || lower.startsWith('zh-hk') || lower.startsWith('zh-mo')) {
    return 'zh-TW';
  }
  // Chino simplificado (zh, zh-cn, zh-sg, ...)
  if (lower.startsWith('zh')) {
    return 'zh';
  }
  // Resto: comparar por prefijo de 2 letras
  const base = lower.slice(0, 2);
  if (SUPPORTED_LANGS.includes(base)) {
    return base;
  }
  return 'en'; // fallback → inglés
}

function getInitialLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
  } catch {
    // localStorage no disponible
  }
  // Detección por idioma del navegador
  const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const lang of navLangs) {
    const resolved = resolveLanguage(lang);
    if (resolved !== 'en') return resolved;
  }
  return resolveLanguage(navigator.language);
}

// Recursos de traducción
const resources = {
  en: {
    translation: {
      meta: {
        title: 'Play Solitaire Online Free - No Signup',
        description: 'Play classic Klondike Solitaire online for free. No signup, no download, no installation — play instantly in your browser on mobile, tablet and desktop.',
      },
      game: {
        badge: '☕ Play · Relax · Rainy Day',
        title: 'Play Solitaire Online Free',
        subtitle: 'Classic Klondike Solitaire — no signup, no download, play instantly in your browser.',
        moves: 'Moves',
        time: 'Time',
        newGame: 'New Game',
        difficulty: 'Difficulty',
        difficultyEasy: 'Easy',
        difficultyNormal: 'Normal',
        difficultyHard: 'Hard',
        difficultyHint: {
          easy: 'Draw 1 card · unlimited redeals',
          normal: 'Draw 3 cards · unlimited redeals',
          hard: 'Draw 3 cards · {{count}} redeal(s) left',
        },
        redealLimitReached: 'No redeals left at this difficulty.',
        youWon: 'You Won!',
        victoryMessage: 'A brilliant game — the cards are celebrating with you!',
        seconds: 'seconds',
        sharePrompt: 'Show off your win and challenge a friend!',
        shareResult: 'Share result',
        copyResult: 'Copy result',
        shareTitle: 'I won at TopSolitaire!',
        shareMessage: 'I won Solitaire on TopSolitaire in {{seconds}} seconds and {{moves}} moves!',
        copied: 'Result copied. Share it with your friends!',
        shareError: 'Could not share or copy the result. Please try again.',
        shareWhatsApp: 'Share on WhatsApp',
        shareFacebook: 'Share on Facebook',
        shareX: 'Share on X',
        close: 'Close',
        solvedIn: 'Solved in {{moves}} moves',
        timeLabel: 'Time: {{time}}',
        playAgain: 'Play Again',
        howToPlay: 'How to play',
        undo: 'Undo',
        rule1: 'Tap the stock pile (top-left) to draw a card.',
        rule2: 'Build foundations up by suit, from Ace to King.',
        rule3: 'Build tableau columns down with alternating colors.',
        rule4: 'Tap a card to move it automatically to its destination.',
        rule5: 'Only Kings can be placed in empty tableau columns.',
        ariaNewGame: 'New Game',
      },
      lang: {
        select: 'Choose language',
      },
      footer: {
        rights: 'Play Solitaire Online Free. All rights reserved.',
        privacy: 'Privacy Policy',
        contact: 'Contact',
      },
    },
  },
es: {
    translation: {
      meta: {
        title: 'Jugar Solitario Online Gratis - Sin Registro',
        description: 'Juega al clásico Klondike Solitario online gratis. Sin registro, sin descargas, sin instalación — juega al instante en tu navegador desde móvil, tableta o escritorio.',
      },
      game: {
        badge: '☕ Juega · Relájate · Día Lluvioso',
        title: 'Jugar Solitario Online Gratis',
        subtitle: 'Klondike Solitario clásico — sin registro, sin descargas, juega al instante en tu navegador.',
        moves: 'Movimientos',
        time: 'Tiempo',
        newGame: 'Nuevo Juego',
        difficulty: 'Dificultad',
        difficultyEasy: 'Fácil',
        difficultyNormal: 'Normal',
        difficultyHard: 'Difícil',
        difficultyHint: {
          easy: 'Saca 1 carta · reciclajes ilimitados',
          normal: 'Saca 3 cartas · reciclajes ilimitados',
          hard: 'Saca 3 cartas · reciclajes restantes: {{count}}',
        },
        redealLimitReached: 'No quedan reciclajes para esta dificultad.',
        youWon: '¡Ganaste!',
        victoryMessage: '¡Una partida brillante! Las cartas lo celebran contigo.',
        seconds: 'segundos',
        sharePrompt: '¡Presume tu victoria y desafía a tus amigos!',
        shareResult: 'Compartir resultado',
        copyResult: 'Copiar resultado',
        shareTitle: '¡Gané en TopSolitaire!',
        shareMessage: '¡Gané al solitario en TopSolitaire en {{seconds}} segundos y {{moves}} movimientos!',
        copied: 'Resultado copiado. ¡Compártelo con tus amigos!',
        shareError: 'No se pudo compartir o copiar el resultado. Inténtalo de nuevo.',
        shareWhatsApp: 'Compartir por WhatsApp',
        shareFacebook: 'Compartir en Facebook',
        shareX: 'Compartir en X',
        close: 'Cerrar',
        solvedIn: 'Resuelto en {{moves}} movimientos',
        timeLabel: 'Tiempo: {{time}}',
        playAgain: 'Jugar de nuevo',
        howToPlay: 'Cómo jugar',
        undo: 'Deshacer',
        rule1: 'Toca el mazo (arriba a la izquierda) para sacar una carta.',
        rule2: 'Construye las bases por palo, del As al Rey.',
        rule3: 'Construye las columnas hacia abajo alternando colores.',
        rule4: 'Toca una carta para moverla automáticamente a su destino.',
        rule5: 'Solo los Reyes pueden colocarse en columnas vacías.',
        ariaNewGame: 'Nuevo Juego',
      },
      lang: {
        select: 'Elegir idioma',
      },
      footer: {
        rights: 'Jugar Solitario Online Gratis. Todos los derechos reservados.',
        privacy: 'Política de Privacidad',
        contact: 'Contacto',
      },
    },
  },
fr: {
    translation: {
      meta: {
        title: 'Jouer au Solitaire en Ligne Gratuit - Sans Inscription',
        description: 'Jouez au Klondike Solitaire classique en ligne gratuitement. Sans inscription, sans téléchargement, sans installation — jouez instantanément dans votre navigateur sur mobile, tablette ou ordinateur.',
      },
      game: {
        badge: '☕ Jouez · Détendez-vous · Jour de Pluie',
        title: 'Jouer au Solitaire en Ligne Gratuitement',
        subtitle: 'Klondike Solitaire classique — sans inscription, sans téléchargement, jouez instantanément dans votre navigateur.',
        moves: 'Coups',
        time: 'Temps',
        newGame: 'Nouvelle Partie',
        difficulty: 'Difficulté',
        difficultyEasy: 'Facile',
        difficultyNormal: 'Normale',
        difficultyHard: 'Difficile',
        difficultyHint: {
          easy: 'Piocher 1 carte · recyclages illimités',
          normal: 'Piocher 3 cartes · recyclages illimités',
          hard: 'Piocher 3 cartes · {{count}} recyclage(s) restant(s)',
        },
        redealLimitReached: 'Aucun recyclage restant à cette difficulté.',
        youWon: 'Vous avez gagné !',
        victoryMessage: 'Une superbe partie ! Les cartes célèbrent votre victoire.',
        seconds: 'secondes',
        sharePrompt: 'Partagez votre victoire et défiez vos amis !',
        shareResult: 'Partager le résultat',
        copyResult: 'Copier le résultat',
        shareTitle: 'J’ai gagné sur TopSolitaire !',
        shareMessage: 'J’ai gagné au solitaire sur TopSolitaire en {{seconds}} secondes et {{moves}} coups !',
        copied: 'Résultat copié. Partagez-le avec vos amis !',
        shareError: 'Impossible de partager ou copier le résultat. Veuillez réessayer.',
        shareWhatsApp: 'Partager sur WhatsApp',
        shareFacebook: 'Partager sur Facebook',
        shareX: 'Partager sur X',
        close: 'Fermer',
        solvedIn: 'Résolu en {{moves}} coups',
        timeLabel: 'Temps : {{time}}',
        playAgain: 'Rejouer',
        howToPlay: 'Comment jouer',
        undo: 'Annuler',
        rule1: 'Cliquez sur la pioche (en haut à gauche) pour tirer une carte.',
        rule2: 'Construisez les fondations par couleur, de l\'As au Roi.',
        rule3: 'Construisez les colonnes en descendant en alternant les couleurs.',
        rule4: 'Touchez une carte pour la déplacer automatiquement vers sa destination.',
        rule5: 'Seuls les Rois peuvent être placés dans les colonnes vides.',
        ariaNewGame: 'Nouvelle Partie',
      },
      lang: {
        select: 'Choisir la langue',
      },
      footer: {
        rights: 'Jouer au Solitaire en Ligne Gratuitement. Tous droits réservés.',
        privacy: 'Politique de confidentialité',
        contact: 'Contact',
      },
    },
  },
it: {
    translation: {
      meta: {
        title: 'Gioca a Solitario Online Gratis - Senza Registrazione',
        description: 'Gioca al classico Klondike Solitario online gratuitamente. Senza registrazione, senza download, senza installazione — gioca subito nel tuo browser su mobile, tablet o desktop.',
      },
      game: {
        badge: '☕ Gioca · Rilassati · Giorno di Pioggia',
        title: 'Gioca a Solitario Online Gratis',
        subtitle: 'Klondike Solitario classico — senza registrazione, senza download, gioca subito nel tuo browser.',
        moves: 'Mosse',
        time: 'Tempo',
        newGame: 'Nuova Partita',
        difficulty: 'Difficoltà',
        difficultyEasy: 'Facile',
        difficultyNormal: 'Normale',
        difficultyHard: 'Difficile',
        difficultyHint: {
          easy: 'Pesca 1 carta · ricicli illimitati',
          normal: 'Pesca 3 carte · ricicli illimitati',
          hard: 'Pesca 3 carte · ricicli rimasti: {{count}}',
        },
        redealLimitReached: 'Non restano ricicli per questa difficoltà.',
        youWon: 'Hai vinto!',
        victoryMessage: 'Una partita splendida! Le carte festeggiano con te.',
        seconds: 'secondi',
        sharePrompt: 'Condividi la vittoria e sfida i tuoi amici!',
        shareResult: 'Condividi risultato',
        copyResult: 'Copia risultato',
        shareTitle: 'Ho vinto su TopSolitaire!',
        shareMessage: 'Ho vinto a solitario su TopSolitaire in {{seconds}} secondi e {{moves}} mosse!',
        copied: 'Risultato copiato. Condividilo con i tuoi amici!',
        shareError: 'Impossibile condividere o copiare il risultato. Riprova.',
        shareWhatsApp: 'Condividi su WhatsApp',
        shareFacebook: 'Condividi su Facebook',
        shareX: 'Condividi su X',
        close: 'Chiudi',
        solvedIn: 'Risolto in {{moves}} mosse',
        timeLabel: 'Tempo: {{time}}',
        playAgain: 'Gioca di nuovo',
        howToPlay: 'Come si gioca',
        undo: 'Annulla',
        rule1: 'Tocca il mazzo (in alto a sinistra) per pescare una carta.',
        rule2: 'Costruisci i fondamenti per seme, dall\'Asso al Re.',
        rule3: 'Costruisci le colonne in ordine decrescente alternando i colori.',
        rule4: 'Tocca una carta per spostarla automaticamente alla sua destinazione.',
        rule5: 'Solo i Re possono essere posti in colonne vuote.',
        ariaNewGame: 'Nuova Partita',
      },
      lang: {
        select: 'Scegli la lingua',
      },
      footer: {
        rights: 'Gioca a Solitario Online Gratis. Tutti i diritti riservati.',
        privacy: 'Informativa sulla privacy',
        contact: 'Contatto',
      },
    },
  },
pl: {
    translation: {
      meta: {
        title: 'Graj w Pasjansa Online za Darmo - Bez Rejestracji',
        description: 'Graj w klasycznego Klondike Pasjansa online za darmo. Bez rejestracji, bez pobierania, bez instalacji — graj natychmiast w przeglądarce na telefonie, tablecie lub komputerze.',
      },
      game: {
        badge: '☕ Graj · Odpocznij · Deszczowy Dzień',
        title: 'Graj w Pasjansa Online za Darmo',
        subtitle: 'Klasyczny Klondike Pasjans — bez rejestracji, bez pobierania, graj natychmiast w przeglądarce.',
        moves: 'Ruchy',
        time: 'Czas',
        newGame: 'Nowa Gra',
        difficulty: 'Poziom trudności',
        difficultyEasy: 'Łatwy',
        difficultyNormal: 'Normalny',
        difficultyHard: 'Trudny',
        difficultyHint: {
          easy: 'Dobieraj 1 kartę · nielimitowane rozdania',
          normal: 'Dobieraj 3 karty · nielimitowane rozdania',
          hard: 'Dobieraj 3 karty · pozostałe rozdania: {{count}}',
        },
        redealLimitReached: 'Brak kolejnych rozdań na tym poziomie.',
        youWon: 'Wygrałeś!',
        victoryMessage: 'Wspaniała gra! Karty świętują razem z Tobą.',
        seconds: 'sekund',
        sharePrompt: 'Pochwal się zwycięstwem i rzuć wyzwanie znajomym!',
        shareResult: 'Udostępnij wynik',
        copyResult: 'Kopiuj wynik',
        shareTitle: 'Wygrywam w TopSolitaire!',
        shareMessage: 'Wygrałem w pasjansa na TopSolitaire w {{seconds}} sekund i {{moves}} ruchach!',
        copied: 'Wynik skopiowany. Udostępnij go znajomym!',
        shareError: 'Nie udało się udostępnić ani skopiować wyniku. Spróbuj ponownie.',
        shareWhatsApp: 'Udostępnij w WhatsApp',
        shareFacebook: 'Udostępnij na Facebooku',
        shareX: 'Udostępnij na X',
        close: 'Zamknij',
        solvedIn: 'Rozwiązane w {{moves}} ruchów',
        timeLabel: 'Czas: {{time}}',
        playAgain: 'Zagraj ponownie',
        howToPlay: 'Jak grać',
        undo: 'Cofnij',
        rule1: 'Kliknij stos kart (w lewym górnym rogu), aby dobrać kartę.',
        rule2: 'Buduj fundamenty wg kolorów, od Asa do Króla.',
        rule3: 'Buduj kolumny w dół, naprzemiennie kolorami.',
        rule4: 'Dotknij karty, aby automatycznie przenieść ją na miejsce docelowe.',
        rule5: 'Tylko Króle mogą być umieszczane w pustych kolumnach.',
        ariaNewGame: 'Nowa Gra',
      },
      lang: {
        select: 'Wybierz język',
      },
      footer: {
        rights: 'Graj w Pasjansa Online za Darmo. Wszelkie prawa zastrzeżone.',
        privacy: 'Polityka prywatności',
        contact: 'Kontakt',
      },
    },
  },
de: {
    translation: {
      meta: {
        title: 'Solitaire Online Kostenlos Spielen - Ohne Anmeldung',
        description: 'Spiele klassisches Klondike Solitaire online kostenlos. Ohne Anmeldung, ohne Download, ohne Installation — direkt im Browser spielen, auf Mobilgerät, Tablet oder Desktop.',
      },
      game: {
        badge: '☕ Spielen · Entspannen · Regentag',
        title: 'Solitaire Online Kostenlos Spielen',
        subtitle: 'Klassisches Klondike Solitaire — ohne Anmeldung, ohne Download, direkt im Browser spielen.',
        moves: 'Züge',
        time: 'Zeit',
        newGame: 'Neues Spiel',
        difficulty: 'Schwierigkeit',
        difficultyEasy: 'Einfach',
        difficultyNormal: 'Normal',
        difficultyHard: 'Schwer',
        difficultyHint: {
          easy: '1 Karte ziehen · unbegrenzte Durchgänge',
          normal: '3 Karten ziehen · unbegrenzte Durchgänge',
          hard: '3 Karten ziehen · noch {{count}} Durchgang(e)',
        },
        redealLimitReached: 'Auf diesem Schwierigkeitsgrad sind keine Durchgänge mehr übrig.',
        youWon: 'Gewonnen!',
        victoryMessage: 'Ein großartiges Spiel! Die Karten feiern mit dir.',
        seconds: 'Sekunden',
        sharePrompt: 'Teile deinen Sieg und fordere deine Freunde heraus!',
        shareResult: 'Ergebnis teilen',
        copyResult: 'Ergebnis kopieren',
        shareTitle: 'Ich habe bei TopSolitaire gewonnen!',
        shareMessage: 'Ich habe Solitaire bei TopSolitaire in {{seconds}} Sekunden und {{moves}} Zügen gewonnen!',
        copied: 'Ergebnis kopiert. Teile es mit deinen Freunden!',
        shareError: 'Das Ergebnis konnte nicht geteilt oder kopiert werden. Bitte versuche es erneut.',
        shareWhatsApp: 'Auf WhatsApp teilen',
        shareFacebook: 'Auf Facebook teilen',
        shareX: 'Auf X teilen',
        close: 'Schließen',
        solvedIn: 'Gelöst in {{moves}} Zügen',
        timeLabel: 'Zeit: {{time}}',
        playAgain: 'Nochmal spielen',
        howToPlay: 'So spielt man',
        undo: 'Rückgängig',
        rule1: 'Tippe auf den Stapel (oben links), um eine Karte zu ziehen.',
        rule2: 'Baue die Fundamente nach Farbe auf, vom Ass zum König.',
        rule3: 'Baue die Reihen absteigend mit abwechselnden Farben.',
        rule4: 'Tippe auf eine Karte, um sie automatisch an ihr Ziel zu bewegen.',
        rule5: 'Nur Könige dürfen in leere Reihen gelegt werden.',
        ariaNewGame: 'Neues Spiel',
      },
      lang: {
        select: 'Sprache wählen',
      },
      footer: {
        rights: 'Solitaire Online Kostenlos Spielen. Alle Rechte vorbehalten.',
        privacy: 'Datenschutzerklärung',
        contact: 'Kontakt',
      },
    },
  },
zh: {
    translation: {
      meta: {
        title: '免费在线玩纸牌接龙 - 无需注册',
        description: '免费在线玩经典克朗代克纸牌接龙。无需注册，无需下载，无需安装 — 在手机、平板或电脑浏览器中即刻畅玩。',
      },
      game: {
        badge: '☕ 玩耍 · 放松 · 雨天',
        title: '免费在线玩纸牌接龙',
        subtitle: '经典克朗代克纸牌接龙 — 无需注册，无需下载，直接在浏览器中畅玩。',
        moves: '步数',
        time: '时间',
        newGame: '新游戏',
        difficulty: '难度',
        difficultyEasy: '简单',
        difficultyNormal: '普通',
        difficultyHard: '困难',
        difficultyHint: {
          easy: '每次抽1张 · 无限次回收',
          normal: '每次抽3张 · 无限次回收',
          hard: '每次抽3张 · 剩余回收次数：{{count}}',
        },
        redealLimitReached: '此难度下没有剩余回收次数。',
        youWon: '你赢了！',
        victoryMessage: '精彩的一局！纸牌也在为你庆祝。',
        seconds: '秒',
        sharePrompt: '分享你的胜利，向朋友发起挑战！',
        shareResult: '分享成绩',
        copyResult: '复制成绩',
        shareTitle: '我在 TopSolitaire 获胜了！',
        shareMessage: '我在 TopSolitaire 玩纸牌接龙，用 {{seconds}} 秒和 {{moves}} 步获胜！',
        copied: '成绩已复制，快分享给朋友吧！',
        shareError: '无法分享或复制成绩，请重试。',
        shareWhatsApp: '分享到 WhatsApp',
        shareFacebook: '分享到 Facebook',
        shareX: '分享到 X',
        close: '关闭',
        solvedIn: '用 {{moves}} 步完成',
        timeLabel: '时间：{{time}}',
        playAgain: '再玩一次',
        howToPlay: '玩法说明',
        undo: '撤销',
        rule1: '点击牌堆（左上角）抽一张牌。',
        rule2: '按花色将牌从A到K构建到基础区。',
        rule3: '按降序并交替颜色构建列。',
        rule4: '点击一张牌，将其自动移动到目标位置。',
        rule5: '只有K可以放到空列上。',
        ariaNewGame: '新游戏',
      },
      lang: {
        select: '选择语言',
      },
      footer: {
        rights: '免费在线玩纸牌接龙。保留所有权利。',
        privacy: '隐私政策',
        contact: '联系我们',
      },
    },
  },
'zh-TW': {
    translation: {
      meta: {
        title: '免費線上玩紙牌接龍 - 無需註冊',
        description: '免費線上玩經典克朗代克紙牌接龍。無需註冊，無需下載，無需安裝 — 在手機、平板或電腦瀏覽器中即刻暢玩。',
      },
      game: {
        badge: '☕ 遊玩 · 放鬆 · 雨天',
        title: '免費線上玩紙牌接龍',
        subtitle: '經典克朗代克紙牌接龍 — 無需註冊，無需下載，直接在瀏覽器中暢玩。',
        moves: '步數',
        time: '時間',
        newGame: '新遊戲',
        difficulty: '難度',
        difficultyEasy: '簡單',
        difficultyNormal: '普通',
        difficultyHard: '困難',
        difficultyHint: {
          easy: '每次抽1張 · 無限次回收',
          normal: '每次抽3張 · 無限次回收',
          hard: '每次抽3張 · 剩餘回收次數：{{count}}',
        },
        redealLimitReached: '此難度下沒有剩餘回收次數。',
        youWon: '你贏了！',
        victoryMessage: '精彩的一局！撲克牌也在為你慶祝。',
        seconds: '秒',
        sharePrompt: '分享你的勝利，向朋友發起挑戰！',
        shareResult: '分享成績',
        copyResult: '複製成績',
        shareTitle: '我在 TopSolitaire 獲勝了！',
        shareMessage: '我在 TopSolitaire 玩紙牌接龍，用 {{seconds}} 秒和 {{moves}} 步獲勝！',
        copied: '成績已複製，快分享給朋友吧！',
        shareError: '無法分享或複製成績，請重試。',
        shareWhatsApp: '分享到 WhatsApp',
        shareFacebook: '分享到 Facebook',
        shareX: '分享到 X',
        close: '關閉',
        solvedIn: '用 {{moves}} 步完成',
        timeLabel: '時間：{{time}}',
        playAgain: '再玩一次',
        howToPlay: '玩法說明',
        undo: '撤銷',
        rule1: '點擊牌堆（左上角）抽一張牌。',
        rule2: '按花色將牌從A到K構建到基礎區。',
        rule3: '按降序並交替顏色構建列。',
        rule4: '點擊一張牌，將其自動移動到目標位置。',
        rule5: '只有K可以放到空列上。',
        ariaNewGame: '新遊戲',
      },
      lang: {
        select: '選擇語言',
      },
      footer: {
        rights: '免費線上玩紙牌接龍。保留所有權利。',
        privacy: '隱私政策',
        contact: '聯絡我們',
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGS,
    interpolation: {
      escapeValue: false, // React ya escapa
    },
    react: {
      useSuspense: false,
    },
  });

// Persistir cambios de idioma en localStorage y aplicar fuente CJK
i18n.on('languageChanged', (lng) => {
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // ignorar
  }
  document.documentElement.setAttribute('data-lang', lng);
});

// Aplicar data-lang inicial (para la fuente CJK)
document.documentElement.setAttribute('data-lang', i18n.language);

export default i18n;
