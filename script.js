/* ════════════════════════════════════════════════
   ARCANA — TAROT READING APP
   script.js — Full app logic (UX-improved)
════════════════════════════════════════════════ */

'use strict';

// ═══════════════════════════════════════════════
// 78-CARD TAROT DECK DATA
// ═══════════════════════════════════════════════
const TAROT_DECK = [
  // ── MAJOR ARCANA ──
  { id:0, name:"The Fool", suit:"Major", arcana:"Major Arcana", number:"0", symbol:"☽", keywords:["beginnings","spontaneity","innocence","free spirit"], upright:"New beginnings, freedom, innocence, a leap of faith into the unknown.", reversed:"Recklessness, foolish risks, holding back from new experiences." },
  { id:1, name:"The Magician", suit:"Major", arcana:"Major Arcana", number:"I", symbol:"✦", keywords:["willpower","skill","resourcefulness","manifestation"], upright:"Manifestation, willpower, desire, skill, and resourcefulness.", reversed:"Manipulation, poor planning, untapped talents." },
  { id:2, name:"The High Priestess", suit:"Major", arcana:"Major Arcana", number:"II", symbol:"☽", keywords:["intuition","mystery","subconscious","inner voice"], upright:"Intuition, sacred knowledge, divine feminine, and the subconscious.", reversed:"Secrets, disconnected from intuition, withdrawal." },
  { id:3, name:"The Empress", suit:"Major", arcana:"Major Arcana", number:"III", symbol:"♀", keywords:["femininity","beauty","nature","abundance"], upright:"Femininity, beauty, nature, nurturing abundance, and fertility.", reversed:"Creative block, dependence on others, smothering." },
  { id:4, name:"The Emperor", suit:"Major", arcana:"Major Arcana", number:"IV", symbol:"♂", keywords:["authority","structure","control","fatherhood"], upright:"Authority, structure, leadership, and a solid foundation.", reversed:"Domination, excessive control, rigidity." },
  { id:5, name:"The Hierophant", suit:"Major", arcana:"Major Arcana", number:"V", symbol:"☩", keywords:["tradition","conformity","morality","institutions"], upright:"Spiritual wisdom, tradition, religious beliefs, and conformity.", reversed:"Rebellion against convention, subversiveness." },
  { id:6, name:"The Lovers", suit:"Major", arcana:"Major Arcana", number:"VI", symbol:"♡", keywords:["love","harmony","relationships","choices"], upright:"Love, harmony, relationships, alignment of values, and choices.", reversed:"Disharmony, imbalance, misaligned values." },
  { id:7, name:"The Chariot", suit:"Major", arcana:"Major Arcana", number:"VII", symbol:"◈", keywords:["control","willpower","victory","determination"], upright:"Control, willpower, success, action, and determination.", reversed:"Lack of control, lack of direction, aggression." },
  { id:8, name:"Strength", suit:"Major", arcana:"Major Arcana", number:"VIII", symbol:"∞", keywords:["courage","patience","control","compassion"], upright:"Inner strength, bravery, compassion, focus, and persuasion.", reversed:"Inner weakness, self-doubt, lack of confidence." },
  { id:9, name:"The Hermit", suit:"Major", arcana:"Major Arcana", number:"IX", symbol:"☿", keywords:["soul-searching","introspection","inner guidance","solitude"], upright:"Soul-searching, introspection, inner guidance, and solitude.", reversed:"Isolation, loneliness, withdrawal." },
  { id:10, name:"Wheel of Fortune", suit:"Major", arcana:"Major Arcana", number:"X", symbol:"◉", keywords:["good luck","karma","life cycles","destiny"], upright:"Good luck, karma, life cycles, destiny, and a turning point.", reversed:"Bad luck, resistance to change, breaking cycles." },
  { id:11, name:"Justice", suit:"Major", arcana:"Major Arcana", number:"XI", symbol:"⚖", keywords:["justice","fairness","truth","cause and effect"], upright:"Justice, fairness, truth, cause and effect, and the law.", reversed:"Unfairness, dishonesty, lack of accountability." },
  { id:12, name:"The Hanged Man", suit:"Major", arcana:"Major Arcana", number:"XII", symbol:"⊕", keywords:["pause","surrender","letting go","new perspectives"], upright:"Pause, surrender, letting go, and seeing with new eyes.", reversed:"Delays, resistance, stalling decisions." },
  { id:13, name:"Death", suit:"Major", arcana:"Major Arcana", number:"XIII", symbol:"⊗", keywords:["endings","change","transformation","transition"], upright:"Endings, change, transformation, transition to something new.", reversed:"Resistance to change, personal transformation delayed." },
  { id:14, name:"Temperance", suit:"Major", arcana:"Major Arcana", number:"XIV", symbol:"◇", keywords:["balance","moderation","patience","purpose"], upright:"Balance, moderation, patience, purpose, and meaning.", reversed:"Imbalance, excess, self-healing, re-alignment." },
  { id:15, name:"The Devil", suit:"Major", arcana:"Major Arcana", number:"XV", symbol:"△", keywords:["shadow self","attachment","addiction","materialism"], upright:"Shadow self, attachment, addiction, restriction, and materialism.", reversed:"Releasing limiting beliefs, exploring dark thoughts safely." },
  { id:16, name:"The Tower", suit:"Major", arcana:"Major Arcana", number:"XVI", symbol:"⚡", keywords:["sudden change","upheaval","chaos","revelation"], upright:"Sudden change, upheaval, chaos, revelation, and disruption.", reversed:"Personal transformation, fear of change, averting disaster." },
  { id:17, name:"The Star", suit:"Major", arcana:"Major Arcana", number:"XVII", symbol:"★", keywords:["hope","faith","renewal","spirituality"], upright:"Hope, faith, rejuvenation, inspiration, and tranquility.", reversed:"Despair, negativity, lack of faith." },
  { id:18, name:"The Moon", suit:"Major", arcana:"Major Arcana", number:"XVIII", symbol:"☾", keywords:["illusion","fear","subconscious","intuition"], upright:"Illusion, fear, the subconscious, and facing the unknown.", reversed:"Release of fear, repressed emotion, inner confusion." },
  { id:19, name:"The Sun", suit:"Major", arcana:"Major Arcana", number:"XIX", symbol:"☀", keywords:["positivity","fun","warmth","success"], upright:"Positivity, fun, warmth, success, vitality, and joy.", reversed:"Temporary sadness, lack of success, excessive optimism." },
  { id:20, name:"Judgement", suit:"Major", arcana:"Major Arcana", number:"XX", symbol:"♩", keywords:["reflection","reckoning","awakening","absolution"], upright:"Reflection, reckoning, awakening, absolution, and inner calling.", reversed:"Self-doubt, refusal of self-examination, inner critic." },
  { id:21, name:"The World", suit:"Major", arcana:"Major Arcana", number:"XXI", symbol:"◎", keywords:["completion","integration","accomplishment","travel"], upright:"Completion, integration, accomplishment, and wholeness.", reversed:"Seeking personal closure, short-cuts, delays." },

  // ── CUPS ──
  { id:22, name:"Ace of Cups", suit:"Cups", arcana:"Minor Arcana", number:"Ace", symbol:"♡", keywords:["new love","compassion","creativity","spirituality"], upright:"New relationships, compassion, creativity, and overwhelming positive emotion.", reversed:"Self-love, intuition blocked, repressed emotions." },
  { id:23, name:"Two of Cups", suit:"Cups", arcana:"Minor Arcana", number:"2", symbol:"♡", keywords:["unified love","partnership","mutual attraction"], upright:"Unified love, partnership, mutual attraction, and relationships.", reversed:"Self-love, break-ups, disharmony." },
  { id:24, name:"Three of Cups", suit:"Cups", arcana:"Minor Arcana", number:"3", symbol:"♡", keywords:["celebration","friendship","creativity","community"], upright:"Celebration, friendship, creativity, and community.", reversed:"Independence, alone time, overindulgence." },
  { id:25, name:"Four of Cups", suit:"Cups", arcana:"Minor Arcana", number:"4", symbol:"♡", keywords:["meditation","contemplation","apathy","re-evaluation"], upright:"Meditation, contemplation, apathy, and re-evaluation.", reversed:"Retreat, withdrawal, checking in for alignment." },
  { id:26, name:"Five of Cups", suit:"Cups", arcana:"Minor Arcana", number:"5", symbol:"♡", keywords:["regret","failure","disappointment","pessimism"], upright:"Regret, failure, disappointment, pessimism, and loss.", reversed:"Personal setbacks, moving on, acceptance." },
  { id:27, name:"Six of Cups", suit:"Cups", arcana:"Minor Arcana", number:"6", symbol:"♡", keywords:["revisiting the past","childhood memories","innocence"], upright:"Revisiting the past, nostalgia, childhood memories, and innocence.", reversed:"Living in the past, forgiveness, lacking playfulness." },
  { id:28, name:"Seven of Cups", suit:"Cups", arcana:"Minor Arcana", number:"7", symbol:"♡", keywords:["opportunities","choices","wishful thinking","illusion"], upright:"Opportunities, choices, wishful thinking, and illusion.", reversed:"Alignment, personal values, overwhelmed by choices." },
  { id:29, name:"Eight of Cups", suit:"Cups", arcana:"Minor Arcana", number:"8", symbol:"♡", keywords:["disappointment","abandonment","withdrawal","escapism"], upright:"Disappointment, abandonment, withdrawal, and moving on.", reversed:"Trying one more time, indecision, aimless drifting." },
  { id:30, name:"Nine of Cups", suit:"Cups", arcana:"Minor Arcana", number:"9", symbol:"♡", keywords:["contentment","satisfaction","gratitude","wish fulfilled"], upright:"Contentment, satisfaction, gratitude, and wish fulfillment.", reversed:"Lack of inner joy, materialism, dissatisfaction." },
  { id:31, name:"Ten of Cups", suit:"Cups", arcana:"Minor Arcana", number:"10", symbol:"♡", keywords:["divine love","blissful relationships","harmony","alignment"], upright:"Divine love, blissful relationships, harmony, and lasting happiness.", reversed:"Disconnection, misaligned values, struggling relationships." },
  { id:32, name:"Page of Cups", suit:"Cups", arcana:"Minor Arcana", number:"Page", symbol:"♡", keywords:["creative opportunities","intuitive messages","youthful energy"], upright:"Creative opportunities, intuitive messages, and curiosity.", reversed:"New ideas, doubting intuition, creative blocks." },
  { id:33, name:"Knight of Cups", suit:"Cups", arcana:"Minor Arcana", number:"Knight", symbol:"♡", keywords:["creativity","romance","charm","imagination"], upright:"Creativity, romance, charm, imagination, and beauty.", reversed:"Overactive imagination, unrealistic, jealousy." },
  { id:34, name:"Queen of Cups", suit:"Cups", arcana:"Minor Arcana", number:"Queen", symbol:"♡", keywords:["compassionate","caring","emotionally stable","intuitive"], upright:"Compassionate, caring, emotionally stable, intuitive, and flowing.", reversed:"Martyrdom, insecurity, dependence on others." },
  { id:35, name:"King of Cups", suit:"Cups", arcana:"Minor Arcana", number:"King", symbol:"♡", keywords:["emotional balance","compassion","diplomacy"], upright:"Emotional balance and control, generosity, and diplomacy.", reversed:"Self-compassion, inner feelings, moodiness." },

  // ── PENTACLES ──
  { id:36, name:"Ace of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"Ace", symbol:"◆", keywords:["new financial opportunity","abundance","prosperity"], upright:"A new financial or career opportunity, manifestation, and abundance.", reversed:"Lost opportunity, lack of planning, scattered energy." },
  { id:37, name:"Two of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"2", symbol:"◆", keywords:["multiple priorities","time management","adaptability"], upright:"Multiple priorities, time management, prioritization, and adaptability.", reversed:"Over-committed, disorganisation, poor financial management." },
  { id:38, name:"Three of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"3", symbol:"◆", keywords:["teamwork","collaboration","learning","implementation"], upright:"Teamwork, initial fulfilment, collaboration, and learning.", reversed:"Disharmony, misalignment, working alone." },
  { id:39, name:"Four of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"4", symbol:"◆", keywords:["saving money","security","conservatism","scarcity"], upright:"Saving money, security, conservatism, scarcity, and control.", reversed:"Over-spending, greed, self-protection." },
  { id:40, name:"Five of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"5", symbol:"◆", keywords:["financial loss","poverty","lack mindset","hardship"], upright:"Financial loss, poverty, lack mindset, isolation, and worry.", reversed:"Recovery, charity, improvement." },
  { id:41, name:"Six of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"6", symbol:"◆", keywords:["generosity","charity","giving","prosperity"], upright:"Giving, receiving, sharing wealth and knowledge, prosperity.", reversed:"Self-care, unpaid debts, one-sided charity." },
  { id:42, name:"Seven of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"7", symbol:"◆", keywords:["long-term view","sustainable results","investment"], upright:"Long-term view, sustainable results, perseverance, and investment.", reversed:"Lack of long-term vision, limited success, impatience." },
  { id:43, name:"Eight of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"8", symbol:"◆", keywords:["apprenticeship","skill development","mastery","diligence"], upright:"Apprenticeship, repetitive tasks, mastery, skill development.", reversed:"Lack of motivation, lack of ambition, mediocrity." },
  { id:44, name:"Nine of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"9", symbol:"◆", keywords:["abundance","luxury","self-sufficiency","financial independence"], upright:"Abundance, luxury, self-sufficiency, financial independence.", reversed:"Self-worth, over-investment in work, hustle culture." },
  { id:45, name:"Ten of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"10", symbol:"◆", keywords:["wealth","financial security","family","long-term success"], upright:"Wealth, financial security, family, long-term success, and tradition.", reversed:"The dark side of wealth, financial failure, loss." },
  { id:46, name:"Page of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"Page", symbol:"◆", keywords:["opportunity","goals","ambition","desire for learning"], upright:"Opportunity, desire for knowledge, goal-setting, and ambition.", reversed:"Lack of progress, procrastination, learn from failure." },
  { id:47, name:"Knight of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"Knight", symbol:"◆", keywords:["hard work","productivity","routine","conservatism"], upright:"Hard work, productivity, routine, conventionalism, and methodical.", reversed:"Self-discipline, boredom, feeling stuck." },
  { id:48, name:"Queen of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"Queen", symbol:"◆", keywords:["practical","homebody","work-life balance","abundance"], upright:"Practical, homebody, motherly, fertile, and work-life balance.", reversed:"Financial independence, self-care, work-home conflict." },
  { id:49, name:"King of Pentacles", suit:"Pentacles", arcana:"Minor Arcana", number:"King", symbol:"◆", keywords:["wealth","business","leadership","security"], upright:"Wealth, business leadership, discipline, and security.", reversed:"Financially inept, obessive with money, stubborn." },

  // ── SWORDS ──
  { id:50, name:"Ace of Swords", suit:"Swords", arcana:"Minor Arcana", number:"Ace", symbol:"✦", keywords:["breakthroughs","clarity","truth","new ideas"], upright:"Breakthroughs, new ideas, mental clarity, success through intellect.", reversed:"Confusion, brutality, chaos, and lacking clarity." },
  { id:51, name:"Two of Swords", suit:"Swords", arcana:"Minor Arcana", number:"2", symbol:"✦", keywords:["difficult decisions","weighing options","impasse","avoidance"], upright:"Difficult decisions, weighing up options, an impasse.", reversed:"Indecision, confusion, information overload." },
  { id:52, name:"Three of Swords", suit:"Swords", arcana:"Minor Arcana", number:"3", symbol:"✦", keywords:["heartbreak","emotional pain","sorrow","grief"], upright:"Heartbreak, emotional pain, sorrow, grief, and hurt.", reversed:"Negative self-talk, releasing pain, optimism." },
  { id:53, name:"Four of Swords", suit:"Swords", arcana:"Minor Arcana", number:"4", symbol:"✦", keywords:["rest","relaxation","meditation","contemplation"], upright:"Rest, relaxation, meditation, contemplation, and recuperation.", reversed:"Exhaustion, burnout, deep contemplation." },
  { id:54, name:"Five of Swords", suit:"Swords", arcana:"Minor Arcana", number:"5", symbol:"✦", keywords:["conflict","disagreements","competition","defeat"], upright:"Conflict, disagreements, competition, defeat, and winning at all costs.", reversed:"Reconciliation, making amends, past wounds." },
  { id:55, name:"Six of Swords", suit:"Swords", arcana:"Minor Arcana", number:"6", symbol:"✦", keywords:["transition","change","rite of passage","moving on"], upright:"Transition, change, rite of passage, releasing baggage.", reversed:"Personal transition, resistance to change." },
  { id:56, name:"Seven of Swords", suit:"Swords", arcana:"Minor Arcana", number:"7", symbol:"✦", keywords:["betrayal","deception","getting away with something","stealth"], upright:"Betrayal, deception, getting away with something, acting strategically.", reversed:"Imposter syndrome, self-deceit, keeping secrets." },
  { id:57, name:"Eight of Swords", suit:"Swords", arcana:"Minor Arcana", number:"8", symbol:"✦", keywords:["negative thoughts","self-imposed restriction","imprisonment"], upright:"Negative thoughts, self-imposed restriction, imprisonment, and victimhood.", reversed:"Self-limiting beliefs, inner critic, freedom." },
  { id:58, name:"Nine of Swords", suit:"Swords", arcana:"Minor Arcana", number:"9", symbol:"✦", keywords:["anxiety","worry","fear","depression"], upright:"Anxiety, worry, fear, depression, and nightmares.", reversed:"Inner turmoil, deep-seated fears, secrets." },
  { id:59, name:"Ten of Swords", suit:"Swords", arcana:"Minor Arcana", number:"10", symbol:"✦", keywords:["painful endings","deep wounds","betrayal","loss"], upright:"Painful endings, deep wounds, betrayal, loss, and crisis.", reversed:"Recovery from trauma, regeneration, resisting endings." },
  { id:60, name:"Page of Swords", suit:"Swords", arcana:"Minor Arcana", number:"Page", symbol:"✦", keywords:["new ideas","curiosity","thirst for knowledge","communication"], upright:"New ideas, curiosity, thirst for knowledge, and new ways of communicating.", reversed:"Self-expression, all talk and no action, haphazard action." },
  { id:61, name:"Knight of Swords", suit:"Swords", arcana:"Minor Arcana", number:"Knight", symbol:"✦", keywords:["ambitious","action-oriented","driven","fast-thinking"], upright:"Ambitious, action-oriented, driven to succeed, fast-thinking.", reversed:"Restless, unfocused, impulsive, burn-out." },
  { id:62, name:"Queen of Swords", suit:"Swords", arcana:"Minor Arcana", number:"Queen", symbol:"✦", keywords:["independent","unbiased judgement","clear boundaries","direct communication"], upright:"Independent, unbiased judgement, clear boundaries, and direct communication.", reversed:"Overly-emotional, easily influenced, bitchy." },
  { id:63, name:"King of Swords", suit:"Swords", arcana:"Minor Arcana", number:"King", symbol:"✦", keywords:["mental clarity","intellectual power","authority","truth"], upright:"Mental clarity, intellectual power, authority, and truth.", reversed:"Quiet power, inner truth, misuse of power." },

  // ── WANDS ──
  { id:64, name:"Ace of Wands", suit:"Wands", arcana:"Minor Arcana", number:"Ace", symbol:"⚡", keywords:["inspiration","new opportunities","growth","potential"], upright:"Inspiration, new opportunities, growth, and potential.", reversed:"An emerging idea, lack of direction, distractions." },
  { id:65, name:"Two of Wands", suit:"Wands", arcana:"Minor Arcana", number:"2", symbol:"⚡", keywords:["future planning","progress","discovery","decisions"], upright:"Future planning, progress, decisions, and discovery.", reversed:"Personal goals, inner alignment, fear of unknown." },
  { id:66, name:"Three of Wands", suit:"Wands", arcana:"Minor Arcana", number:"3", symbol:"⚡", keywords:["progress","expansion","foresight","overseas opportunities"], upright:"Progress, expansion, foresight, and overseas opportunities.", reversed:"Playing safe, lack of foresight, unexpected delays." },
  { id:67, name:"Four of Wands", suit:"Wands", arcana:"Minor Arcana", number:"4", symbol:"⚡", keywords:["celebration","joy","harmony","relaxation"], upright:"Celebration, joy, harmony, relaxation, and homecoming.", reversed:"Personal celebration, inner harmony, conflict with others." },
  { id:68, name:"Five of Wands", suit:"Wands", arcana:"Minor Arcana", number:"5", symbol:"⚡", keywords:["conflict","disagreements","competition","tension"], upright:"Conflict, disagreements, competition, tension, and diversity.", reversed:"Inner conflict, conflict avoidance, tension release." },
  { id:69, name:"Six of Wands", suit:"Wands", arcana:"Minor Arcana", number:"6", symbol:"⚡", keywords:["success","public recognition","progress","self-confidence"], upright:"Success, public recognition, progress, self-confidence.", reversed:"Private achievement, personal definition of success, fall from grace." },
  { id:70, name:"Seven of Wands", suit:"Wands", arcana:"Minor Arcana", number:"7", symbol:"⚡", keywords:["challenge","competition","protection","perseverance"], upright:"Challenge, competition, protection, perseverance.", reversed:"Exhausted, giving up, overwhelmed." },
  { id:71, name:"Eight of Wands", suit:"Wands", arcana:"Minor Arcana", number:"8", symbol:"⚡", keywords:["movement","fast paced change","action","alignment"], upright:"Movement, fast-paced change, action, alignment, and air travel.", reversed:"Delays, frustration, resisting change." },
  { id:72, name:"Nine of Wands", suit:"Wands", arcana:"Minor Arcana", number:"9", symbol:"⚡", keywords:["resilience","courage","persistence","test of faith"], upright:"Resilience, courage, persistence, test of faith.", reversed:"Inner resources, struggle, overwhelm, defensive." },
  { id:73, name:"Ten of Wands", suit:"Wands", arcana:"Minor Arcana", number:"10", symbol:"⚡", keywords:["burden","extra responsibility","hard work","completion"], upright:"Burden, extra responsibility, hard work, and completion.", reversed:"Doing it all, carrying the burden, delegation, release." },
  { id:74, name:"Page of Wands", suit:"Wands", arcana:"Minor Arcana", number:"Page", symbol:"⚡", keywords:["inspiration","ideas","discovery","limitless potential"], upright:"Inspiration, ideas, discovery, limitless potential, and free spirit.", reversed:"Newly formed ideas, redirecting energy, inner child." },
  { id:75, name:"Knight of Wands", suit:"Wands", arcana:"Minor Arcana", number:"Knight", symbol:"⚡", keywords:["energy","passion","inspired action","adventure"], upright:"Energy, passion, inspired action, adventure, and impulsiveness.", reversed:"Passion project, haste, scattered energy, delays." },
  { id:76, name:"Queen of Wands", suit:"Wands", arcana:"Minor Arcana", number:"Queen", symbol:"⚡", keywords:["courage","confidence","independence","social butterfly"], upright:"Courage, confidence, independence, social butterfly, and determination.", reversed:"Self-respect, self-confidence, introverted." },
  { id:77, name:"King of Wands", suit:"Wands", arcana:"Minor Arcana", number:"King", symbol:"⚡", keywords:["natural-born leader","vision","entrepreneur","honour"], upright:"Natural-born leader, vision, entrepreneur, and honour.", reversed:"Impulsive, forceful, tyrant, vehement." },
];

const SPREAD_POSITIONS = ["Past", "Present", "Future"];
const GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
const LS_API_KEY = "arcana_gemini_key";
const LS_HISTORY = "arcana_reading_history";

// ═══════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════
let state = {
  currentScreen: 'welcome',
  question: '',
  shuffledDeck: [],
  shuffleCount: 0,
  selectedIndices: [],
  selectedCards: [],   // [{card, reversed, position}]
  currentReading: null,
};

// ═══════════════════════════════════════════════
// UTILITY
// ═══════════════════════════════════════════════
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randomBool() { return Math.random() < 0.35; }

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-US', {
    month:'short', day:'numeric', year:'numeric', hour:'2-digit', minute:'2-digit'
  });
}

function getApiKey() {
  return localStorage.getItem(LS_API_KEY) || '';
}

function getHistory() {
  try { return JSON.parse(localStorage.getItem(LS_HISTORY)) || []; }
  catch { return []; }
}

function saveHistory(h) {
  localStorage.setItem(LS_HISTORY, JSON.stringify(h));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

// ═══════════════════════════════════════════════
// SCREEN NAVIGATION — no scroll-to-top!
// ═══════════════════════════════════════════════

// Define screen order so we know forward vs backward
const SCREEN_ORDER = ['welcome', 'question', 'shuffle', 'select', 'result', 'history'];

function showScreen(id, direction = 'forward') {
  const allScreens = document.querySelectorAll('.screen');
  const target = document.getElementById('screen-' + id);
  if (!target) return;

  // Hide all
  allScreens.forEach(s => {
    s.classList.remove('active', 'slide-in', 'slide-in-back');
    s.style.display = 'none';
  });

  // Determine animation direction
  const animClass = direction === 'back' ? 'slide-in-back' : 'slide-in';

  // Show target with animation (skip animation for welcome)
  target.style.display = 'block';
  if (id !== 'welcome') {
    target.classList.add('active', animClass);
  } else {
    target.classList.add('active');
  }

  state.currentScreen = id;

  // Scroll the nav into view (to top of page) — quietly, without jarring jump
  // Only scroll to top of nav area, not full page
  const nav = document.querySelector('.top-nav');
  if (nav) {
    nav.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Update progress stepper
  updateProgressStepper(id);

  // Clean up animation classes after they finish
  target.addEventListener('animationend', () => {
    target.classList.remove('slide-in', 'slide-in-back');
  }, { once: true });
}

// ═══════════════════════════════════════════════
// PROGRESS STEPPER
// ═══════════════════════════════════════════════
const STEP_SCREENS = ['question', 'shuffle', 'select', 'result'];

function updateProgressStepper(screenId) {
  const progressEl = document.getElementById('step-progress');
  if (!progressEl) return;

  const isReadingFlow = STEP_SCREENS.includes(screenId);

  if (isReadingFlow) {
    progressEl.classList.add('visible');
  } else {
    progressEl.classList.remove('visible');
  }

  const stepItems = progressEl.querySelectorAll('.step-item');
  const stepLines = progressEl.querySelectorAll('.step-line');

  const currentIdx = STEP_SCREENS.indexOf(screenId);

  stepItems.forEach((item, i) => {
    item.classList.remove('active', 'done');
    if (i < currentIdx) item.classList.add('done');
    else if (i === currentIdx) item.classList.add('active');
  });

  stepLines.forEach((line, i) => {
    line.classList.remove('done');
    if (i < currentIdx) line.classList.add('done');
  });
}

// ═══════════════════════════════════════════════
// MODALS
// ═══════════════════════════════════════════════
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

// ═══════════════════════════════════════════════
// DECK BUILDING (visual stack)
// ═══════════════════════════════════════════════
function buildDeckStack() {
  const stack = document.getElementById('deck-stack');
  stack.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const card = document.createElement('div');
    card.className = 'deck-card';
    stack.appendChild(card);
  }
}

// ═══════════════════════════════════════════════
// SHUFFLE
// ═══════════════════════════════════════════════
function doShuffle() {
  state.shuffledDeck = shuffle(TAROT_DECK);
  state.shuffleCount++;

  const stack = document.getElementById('deck-stack');
  stack.classList.add('shuffling');
  setTimeout(() => stack.classList.remove('shuffling'), 700);

  const hint = document.getElementById('shuffle-hint');
  hint.textContent = state.shuffleCount === 1
    ? 'Shuffled once — shuffle again if you wish'
    : `Shuffled ${state.shuffleCount} times`;

  if (state.shuffleCount >= 1) {
    document.getElementById('btn-to-select').classList.remove('hidden');
  }
}

// ═══════════════════════════════════════════════
// CARD SELECTION FAN
// ═══════════════════════════════════════════════
function buildCardFan() {
  const fan = document.getElementById('card-fan-area');
  fan.innerHTML = '';
  state.selectedIndices = [];
  updateTracker();

  state.shuffledDeck.forEach((card, idx) => {
    const el = document.createElement('div');
    el.className = 'fan-card';
    el.dataset.idx = idx;
    el.innerHTML = `<span class="card-number">${idx + 1}</span>`;
    el.addEventListener('click', () => selectCard(idx, el));
    fan.appendChild(el);
  });
}

function selectCard(idx, el) {
  if (el.classList.contains('selected') || el.classList.contains('disabled')) return;
  if (state.selectedIndices.length >= 3) return;

  state.selectedIndices.push(idx);
  el.classList.add('selected');

  updateTracker();

  if (state.selectedIndices.length === 3) {
    // disable the rest
    document.querySelectorAll('.fan-card:not(.selected)').forEach(c => c.classList.add('disabled'));
    // Show floating FAB instead of inline button
    showRevealFab();
  }
}

function updateTracker() {
  const slots = document.querySelectorAll('.tracker-slot');
  slots.forEach((slot, i) => {
    const idx = state.selectedIndices[i];
    const indicator = slot.querySelector('.slot-indicator');
    if (idx !== undefined) {
      const cardName = state.shuffledDeck[idx].name;
      indicator.textContent = cardName.length > 10 ? cardName.substring(0,10)+'…' : cardName;
      slot.classList.add('filled');
    } else {
      indicator.textContent = '—';
      slot.classList.remove('filled');
    }
  });
}

function showRevealFab() {
  const fab = document.getElementById('reveal-fab');
  if (fab) {
    fab.classList.remove('hidden');
    // Trigger CSS transition (needs a tiny delay after removing hidden)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fab.classList.add('visible');
      });
    });
  }
}

function hideRevealFab() {
  const fab = document.getElementById('reveal-fab');
  if (fab) {
    fab.classList.remove('visible');
    setTimeout(() => fab.classList.add('hidden'), 400);
  }
}

// ═══════════════════════════════════════════════
// REVEAL & BUILD RESULT
// ═══════════════════════════════════════════════
function revealCards() {
  hideRevealFab();

  state.selectedCards = state.selectedIndices.map((idx, pos) => ({
    card: state.shuffledDeck[idx],
    reversed: randomBool(),
    position: SPREAD_POSITIONS[pos],
  }));

  renderResultCards();
  showScreen('result');
  document.getElementById('result-question').textContent = state.question;
  fetchReading();
}

function renderResultCards() {
  const container = document.getElementById('result-cards');
  container.innerHTML = '';

  state.selectedCards.forEach(({ card, reversed, position }) => {
    const wrap = document.createElement('div');
    wrap.className = 'result-card-wrap';

    wrap.innerHTML = `
      <div class="result-card-face${reversed ? ' reversed' : ''}">
        <div class="card-face-symbol">${card.symbol}</div>
        <div class="card-face-name">${card.name}</div>
      </div>
      <div class="result-card-info">
        <div class="result-card-position">${position}</div>
        <div class="result-card-title">${card.name}</div>
        ${reversed ? '<span class="result-card-reversed">Reversed</span>' : ''}
      </div>
    `;
    container.appendChild(wrap);
  });
}

// ═══════════════════════════════════════════════
// GEMINI API CALL
// ═══════════════════════════════════════════════
async function fetchReading() {
  const apiKey = getApiKey();
  if (!apiKey) {
    showReadingError('No API key found. Please add your Gemini API key in Settings (⚙).');
    return;
  }

  showReadingLoading();

  const prompt = buildPrompt();

  try {
    const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.85,
          maxOutputTokens: 1800,
        },
        safetySettings: [
          { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
        ]
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      const msg = errData?.error?.message || `HTTP ${res.status}`;
      showReadingError(msg);
      return;
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      showReadingError('The oracle returned an empty response. Please try again.');
      return;
    }

    displayReading(text);
    saveReadingToHistory(text);

    // Smoothly scroll down to the reading box once content is ready
    setTimeout(() => {
      const readingBox = document.getElementById('reading-box');
      if (readingBox) {
        readingBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 200);

  } catch (err) {
    showReadingError(err.message || 'Network error. Please check your connection.');
  }
}

function buildPrompt() {
  const cardLines = state.selectedCards.map(({ card, reversed, position }, i) => {
    const meaning = reversed ? card.reversed : card.upright;
    return `Card ${i+1} — ${position} Position:
  Name: ${card.name}
  Arcana: ${card.arcana}
  Orientation: ${reversed ? 'REVERSED' : 'UPRIGHT'}
  Keywords: ${card.keywords.join(', ')}
  Meaning: ${meaning}`;
  }).join('\n\n');

  return `You are an experienced tarot reader.

User Question:
${state.question}

Selected Cards:
${cardLines}

Rules:
1. First answer the user's question directly.
2. If the question is Yes/No, provide: Answer: Yes / No / Uncertain
3. Then explain why using the cards.
4. Keep responses concise.
5. If the user writes in Bengali, respond entirely in Bengali.
6. Do not use phrases like "The cards speak in whispers", "My dear seeker", or "The universe says".
7. Be practical and natural.

Please provide your reading with clearly labelled sections using ## headings:
## Answer
## Card One — ${state.selectedCards[0].position}: ${state.selectedCards[0].card.name}
## Card Two — ${state.selectedCards[1].position}: ${state.selectedCards[1].card.name}
## Card Three — ${state.selectedCards[2].position}: ${state.selectedCards[2].card.name}
## Overall Guidance
## Final Message`;
}

function showReadingLoading() {
  document.getElementById('reading-loading').classList.remove('hidden');
  document.getElementById('reading-content').classList.add('hidden');
  document.getElementById('reading-error').classList.add('hidden');
}

function showReadingError(msg) {
  document.getElementById('reading-loading').classList.add('hidden');
  document.getElementById('reading-content').classList.add('hidden');
  const errEl = document.getElementById('reading-error');
  errEl.classList.remove('hidden');
  document.getElementById('error-detail').textContent = msg;
}

function displayReading(text) {
  document.getElementById('reading-loading').classList.add('hidden');
  document.getElementById('reading-error').classList.add('hidden');
  const content = document.getElementById('reading-content');
  content.classList.remove('hidden');
  content.innerHTML = formatReadingText(text);
}

function formatReadingText(text) {
  let html = '';
  const lines = text.split('\n');
  let inParagraph = false;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) {
      if (inParagraph) { html += '</p>'; inParagraph = false; }
      return;
    }
    if (trimmed.startsWith('## ')) {
      if (inParagraph) { html += '</p>'; inParagraph = false; }
      const isLast = trimmed.toLowerCase().includes('final message');
      if (isLast) {
        html += `<h3>${escapeHtml(trimmed.slice(3))}</h3><div class="final-message">`;
      } else {
        html += `<h3>${escapeHtml(trimmed.slice(3))}</h3>`;
      }
    } else if (trimmed.startsWith('# ')) {
      if (inParagraph) { html += '</p>'; inParagraph = false; }
      html += `<h3>${escapeHtml(trimmed.slice(2))}</h3>`;
    } else {
      if (!inParagraph) { html += '<p>'; inParagraph = true; }
      else html += ' ';
      html += escapeHtml(trimmed);
    }
  });

  if (inParagraph) html += '</p>';
  if (text.toLowerCase().includes('final message')) html += '</div>';
  return html;
}

// ═══════════════════════════════════════════════
// HISTORY
// ═══════════════════════════════════════════════
function saveReadingToHistory(readingText) {
  const history = getHistory();
  const entry = {
    id: Date.now(),
    date: Date.now(),
    question: state.question,
    cards: state.selectedCards.map(({ card, reversed, position }) => ({
      name: card.name, reversed, position
    })),
    reading: readingText,
  };
  history.unshift(entry);
  if (history.length > 50) history.splice(50);
  saveHistory(history);
  state.currentReading = entry;
}

function renderHistory() {
  const list = document.getElementById('history-list');
  const history = getHistory();

  if (!history.length) {
    list.innerHTML = `<div class="history-empty"><span>◎</span>No readings yet.<br/>Begin your first consultation with the cards.</div>`;
    return;
  }

  list.innerHTML = history.map(entry => `
    <div class="history-item" data-id="${entry.id}">
      <div class="history-item-header" data-toggle="${entry.id}">
        <div class="history-item-meta">
          <div class="history-date">${formatDate(entry.date)}</div>
          <div class="history-question">${escapeHtml(entry.question)}</div>
          <div class="history-cards-mini">
            ${entry.cards.map(c => `<span class="mini-card">${escapeHtml(c.name)}${c.reversed ? ' ↻' : ''}</span>`).join('')}
          </div>
        </div>
        <div class="history-item-actions">
          <button class="btn-expand" data-toggle="${entry.id}" title="Expand">▾</button>
          <button class="btn-delete" data-delete="${entry.id}" title="Delete">✕</button>
        </div>
      </div>
      <div class="history-item-body" id="history-body-${entry.id}">
        ${formatReadingText(entry.reading)}
      </div>
    </div>
  `).join('');

  list.querySelectorAll('[data-toggle]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.dataset.delete) return;
      const id = el.dataset.toggle;
      const body = document.getElementById('history-body-' + id);
      if (body) body.classList.toggle('open');
    });
  });

  list.querySelectorAll('[data-delete]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.delete);
      const h = getHistory().filter(x => x.id !== id);
      saveHistory(h);
      renderHistory();
    });
  });
}

// ═══════════════════════════════════════════════
// DAILY CARD
// ═══════════════════════════════════════════════
function showDailyCard() {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const idx = seed % TAROT_DECK.length;
  const card = TAROT_DECK[idx];
  const reversed = (seed % 3 === 0);

  const content = document.getElementById('daily-card-content');
  content.innerHTML = `
    <div class="daily-card-display">
      <div class="daily-card-visual${reversed ? ' reversed' : ''}">
        <div class="symbol">${card.symbol}</div>
        <div class="name">${card.name}</div>
      </div>
      <div class="daily-card-info">
        <h3>${card.name}${reversed ? ' (Reversed)' : ''}</h3>
        <span class="daily-card-arcana">${card.arcana} · ${card.suit}</span>
        <div class="daily-card-keywords">${card.keywords.join(' · ')}</div>
        <div class="daily-card-meaning">${reversed ? card.reversed : card.upright}</div>
      </div>
    </div>
    <p style="font-size:0.85rem; color:var(--ink-faint); font-style:italic; text-align:center;">
      Today's card changes daily at midnight. Carry this energy with you.
    </p>
  `;

  openModal('daily-modal');
}

// ═══════════════════════════════════════════════
// GLOSSARY
// ═══════════════════════════════════════════════
function renderGlossary(filter = '') {
  const list = document.getElementById('glossary-list');
  const cards = filter
    ? TAROT_DECK.filter(c =>
        c.name.toLowerCase().includes(filter.toLowerCase()) ||
        c.suit.toLowerCase().includes(filter.toLowerCase()) ||
        c.keywords.some(k => k.toLowerCase().includes(filter.toLowerCase()))
      )
    : TAROT_DECK;

  if (!cards.length) {
    list.innerHTML = '<p style="text-align:center;color:var(--ink-faint);font-style:italic;padding:1rem;">No cards found.</p>';
    return;
  }

  list.innerHTML = cards.map(card => `
    <div class="glossary-item">
      <div class="glossary-item-header" data-gcard="${card.id}">
        <span class="glossary-symbol">${card.symbol}</span>
        <span class="glossary-name">${card.name}</span>
        <span class="glossary-arcana-badge">${card.arcana === 'Major Arcana' ? 'Major' : card.suit}</span>
        <span style="color:var(--ink-faint);font-size:0.8rem;">▾</span>
      </div>
      <div class="glossary-item-body" id="gcard-body-${card.id}">
        <div class="glossary-keywords">${card.keywords.join(' · ')}</div>
        <div class="glossary-meanings">
          <div class="meaning-block">
            <div class="meaning-label">↑ Upright</div>
            <div class="meaning-text">${card.upright}</div>
          </div>
          <div class="meaning-block">
            <div class="meaning-label">↓ Reversed</div>
            <div class="meaning-text">${card.reversed}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('[data-gcard]').forEach(el => {
    el.addEventListener('click', () => {
      const body = document.getElementById('gcard-body-' + el.dataset.gcard);
      if (body) body.classList.toggle('open');
    });
  });
}

// ═══════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════
function openSettings() {
  const keyInput = document.getElementById('api-key-input');
  const existing = getApiKey();
  keyInput.value = existing ? '•'.repeat(Math.min(existing.length, 30)) : '';
  document.getElementById('key-status').classList.add('hidden');
  openModal('settings-modal');
}

function saveApiKey() {
  const raw = document.getElementById('api-key-input').value.trim();
  if (!raw || raw.startsWith('•')) {
    const status = document.getElementById('key-status');
    status.textContent = getApiKey() ? 'Key already saved.' : 'Please enter a key.';
    status.className = 'key-status ' + (getApiKey() ? 'success' : 'error');
    status.classList.remove('hidden');
    return;
  }

  localStorage.setItem(LS_API_KEY, raw);
  const status = document.getElementById('key-status');
  status.textContent = '✓ API key saved successfully.';
  status.className = 'key-status success';
  status.classList.remove('hidden');
  setTimeout(() => closeModal('settings-modal'), 1200);
}

// ═══════════════════════════════════════════════
// RESET FOR NEW READING
// ═══════════════════════════════════════════════
function resetForNewReading() {
  state.question = '';
  state.shuffledDeck = [];
  state.shuffleCount = 0;
  state.selectedIndices = [];
  state.selectedCards = [];
  state.currentReading = null;

  document.getElementById('question-input').value = '';
  document.getElementById('char-count').textContent = '0';
  document.getElementById('btn-to-select').classList.add('hidden');
  hideRevealFab();

  buildDeckStack();
  showScreen('welcome');
}

// ═══════════════════════════════════════════════
// EVENT LISTENERS — INIT
// ═══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {

  // Build deck visual
  buildDeckStack();

  // Initial screen setup — show all screens as display:none except welcome
  document.querySelectorAll('.screen').forEach(s => {
    if (!s.classList.contains('active')) {
      s.style.display = 'none';
    }
  });

  // ── Welcome ──
  document.getElementById('btn-begin').addEventListener('click', () => {
    showScreen('question');
    // Auto-focus question textarea for quick entry
    setTimeout(() => {
      document.getElementById('question-input').focus();
    }, 380);
  });

  // ── Question ──
  const qInput = document.getElementById('question-input');
  qInput.addEventListener('input', () => {
    document.getElementById('char-count').textContent = qInput.value.length;
  });

  document.getElementById('btn-back-welcome').addEventListener('click', () => showScreen('welcome', 'back'));

  document.getElementById('btn-to-shuffle').addEventListener('click', () => {
    const q = qInput.value.trim();
    if (!q) {
      qInput.focus();
      qInput.style.borderColor = 'var(--gold)';
      qInput.placeholder = 'Please enter your question before continuing…';
      // Shake animation hint
      qInput.style.animation = 'none';
      qInput.offsetHeight; // reflow
      qInput.style.animation = '';
      return;
    }
    state.question = q;
    document.getElementById('shuffle-question-display').textContent = q;
    showScreen('shuffle');
  });

  // ── Shuffle ──
  document.getElementById('btn-shuffle').addEventListener('click', doShuffle);
  document.getElementById('deck-stack').addEventListener('click', doShuffle);

  document.getElementById('btn-back-question').addEventListener('click', () => showScreen('question', 'back'));

  document.getElementById('btn-to-select').addEventListener('click', () => {
    buildCardFan();
    showScreen('select');
  });

  // ── Selection ──
  document.getElementById('btn-back-shuffle').addEventListener('click', () => {
    state.shuffleCount = 0;
    document.getElementById('btn-to-select').classList.add('hidden');
    document.getElementById('shuffle-hint').textContent = 'Click to begin shuffling';
    hideRevealFab();
    showScreen('shuffle', 'back');
  });

  // Floating Reveal FAB
  document.getElementById('btn-reveal').addEventListener('click', revealCards);

  // ── Result ──
  document.getElementById('btn-retry').addEventListener('click', fetchReading);
  document.getElementById('btn-new-reading').addEventListener('click', resetForNewReading);
  document.getElementById('btn-view-history').addEventListener('click', () => {
    renderHistory();
    showScreen('history');
  });

  // ── History ──
  document.getElementById('btn-back-from-history').addEventListener('click', () => showScreen('welcome', 'back'));

  // ── Nav ──
  document.getElementById('btn-settings').addEventListener('click', openSettings);
  document.getElementById('btn-history').addEventListener('click', () => {
    renderHistory();
    showScreen('history');
  });
  document.getElementById('btn-daily').addEventListener('click', showDailyCard);
  document.getElementById('btn-glossary').addEventListener('click', () => {
    renderGlossary();
    openModal('glossary-modal');
  });

  // ── Settings Modal ──
  document.getElementById('close-settings').addEventListener('click', () => closeModal('settings-modal'));
  document.getElementById('save-api-key').addEventListener('click', saveApiKey);

  document.getElementById('api-key-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') saveApiKey();
  });

  // ── Daily Modal ──
  document.getElementById('close-daily').addEventListener('click', () => closeModal('daily-modal'));

  // ── Glossary Modal ──
  document.getElementById('close-glossary').addEventListener('click', () => closeModal('glossary-modal'));
  document.getElementById('glossary-search').addEventListener('input', (e) => {
    renderGlossary(e.target.value);
  });

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.add('hidden');
      }
    });
  });

  // Enter to submit question
  document.getElementById('question-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      document.getElementById('btn-to-shuffle').click();
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => m.classList.add('hidden'));
    }
  });

});
