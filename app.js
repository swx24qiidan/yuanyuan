// ==================== 单词题库 ====================
// 初二水平词汇，含音标和中文释义
const WORD_BANK = [
  { en: "beautiful", phonetic: "/ˈbjuːtɪf(ə)l/", cn: "美丽的", type: "adj." },
  { en: "adventure", phonetic: "/ədˈventʃə(r)/", cn: "冒险；奇遇", type: "n." },
  { en: "ancient", phonetic: "/ˈeɪnʃənt/", cn: "古代的；古老的", type: "adj." },
  { en: "atmosphere", phonetic: "/ˈætməsfɪə(r)/", cn: "大气；气氛", type: "n." },
  { en: "balance", phonetic: "/ˈbæləns/", cn: "平衡", type: "n./v." },
  { en: "behavior", phonetic: "/bɪˈheɪvjə(r)/", cn: "行为；举止", type: "n." },
  { en: "believe", phonetic: "/bɪˈliːv/", cn: "相信；认为", type: "v." },
  { en: "brilliant", phonetic: "/ˈbrɪliənt/", cn: "杰出的；明亮的", type: "adj." },
  { en: "celebrate", phonetic: "/ˈselɪbreɪt/", cn: "庆祝", type: "v." },
  { en: "challenge", phonetic: "/ˈtʃælɪndʒ/", cn: "挑战", type: "n./v." },
  { en: "character", phonetic: "/ˈkærəktə(r)/", cn: "性格；角色；汉字", type: "n." },
  { en: "climate", phonetic: "/ˈklaɪmət/", cn: "气候", type: "n." },
  { en: "comfortable", phonetic: "/ˈkʌmftəbl/", cn: "舒适的", type: "adj." },
  { en: "communicate", phonetic: "/kəˈmjuːnɪkeɪt/", cn: "交流；沟通", type: "v." },
  { en: "community", phonetic: "/kəˈmjuːnəti/", cn: "社区；团体", type: "n." },
  { en: "compare", phonetic: "/kəmˈpeə(r)/", cn: "比较；对比", type: "v." },
  { en: "complete", phonetic: "/kəmˈpliːt/", cn: "完成；完整的", type: "v./adj." },
  { en: "concentrate", phonetic: "/ˈkɒnsntreɪt/", cn: "集中；专心", type: "v." },
  { en: "confident", phonetic: "/ˈkɒnfɪdənt/", cn: "自信的", type: "adj." },
  { en: "connect", phonetic: "/kəˈnekt/", cn: "连接；联系", type: "v." },
  { en: "continue", phonetic: "/kənˈtɪnjuː/", cn: "继续", type: "v." },
  { en: "convenient", phonetic: "/kənˈviːniənt/", cn: "方便的", type: "adj." },
  { en: "courage", phonetic: "/ˈkʌrɪdʒ/", cn: "勇气", type: "n." },
  { en: "curious", phonetic: "/ˈkjʊəriəs/", cn: "好奇的", type: "adj." },
  { en: "dangerous", phonetic: "/ˈdeɪndʒərəs/", cn: "危险的", type: "adj." },
  { en: "decorate", phonetic: "/ˈdekəreɪt/", cn: "装饰；装点", type: "v." },
  { en: "delicious", phonetic: "/dɪˈlɪʃəs/", cn: "美味的", type: "adj." },
  { en: "describe", phonetic: "/dɪˈskraɪb/", cn: "描述；形容", type: "v." },
  { en: "direction", phonetic: "/dəˈrekʃn/", cn: "方向；指导", type: "n." },
  { en: "discover", phonetic: "/dɪˈskʌvə(r)/", cn: "发现", type: "v." },
  { en: "distance", phonetic: "/ˈdɪstəns/", cn: "距离", type: "n." },
  { en: "education", phonetic: "/ˌedʒuˈkeɪʃn/", cn: "教育", type: "n." },
  { en: "encourage", phonetic: "/ɪnˈkʌrɪdʒ/", cn: "鼓励", type: "v." },
  { en: "energy", phonetic: "/ˈenədʒi/", cn: "能量；精力", type: "n." },
  { en: "environment", phonetic: "/ɪnˈvaɪrənmənt/", cn: "环境", type: "n." },
  { en: "especially", phonetic: "/ɪˈspeʃəli/", cn: "特别；尤其", type: "adv." },
  { en: "excellent", phonetic: "/ˈeksələnt/", cn: "优秀的；极好的", type: "adj." },
  { en: "exercise", phonetic: "/ˈeksəsaɪz/", cn: "锻炼；练习", type: "n./v." },
  { en: "experience", phonetic: "/ɪkˈspɪəriəns/", cn: "经验；经历", type: "n./v." },
  { en: "explore", phonetic: "/ɪkˈsplɔː(r)/", cn: "探索", type: "v." },
  { en: "familiar", phonetic: "/fəˈmɪliə(r)/", cn: "熟悉的", type: "adj." },
  { en: "favorite", phonetic: "/ˈfeɪvərɪt/", cn: "最喜欢的", type: "adj./n." },
  { en: "foreign", phonetic: "/ˈfɒrən/", cn: "外国的", type: "adj." },
  { en: "generous", phonetic: "/ˈdʒenərəs/", cn: "慷慨的；大方的", type: "adj." },
  { en: "government", phonetic: "/ˈɡʌvənmənt/", cn: "政府", type: "n." },
  { en: "grateful", phonetic: "/ˈɡreɪtf(ə)l/", cn: "感激的", type: "adj." },
  { en: "handsome", phonetic: "/ˈhænsəm/", cn: "英俊的", type: "adj." },
  { en: "healthy", phonetic: "/ˈhelθi/", cn: "健康的", type: "adj." },
  { en: "honest", phonetic: "/ˈɒnɪst/", cn: "诚实的", type: "adj." },
  { en: "imagine", phonetic: "/ɪˈmædʒɪn/", cn: "想象", type: "v." },
  { en: "important", phonetic: "/ɪmˈpɔːtnt/", cn: "重要的", type: "adj." },
  { en: "include", phonetic: "/ɪnˈkluːd/", cn: "包括；包含", type: "v." },
  { en: "independent", phonetic: "/ˌɪndɪˈpendənt/", cn: "独立的", type: "adj." },
  { en: "influence", phonetic: "/ˈɪnfluəns/", cn: "影响", type: "n./v." },
  { en: "information", phonetic: "/ˌɪnfəˈmeɪʃn/", cn: "信息", type: "n." },
  { en: "intelligent", phonetic: "/ɪnˈtelɪdʒənt/", cn: "聪明的", type: "adj." },
  { en: "interesting", phonetic: "/ˈɪntrəstɪŋ/", cn: "有趣的", type: "adj." },
  { en: "invention", phonetic: "/ɪnˈvenʃn/", cn: "发明", type: "n." },
  { en: "journey", phonetic: "/ˈdʒɜːni/", cn: "旅行；旅程", type: "n." },
  { en: "knowledge", phonetic: "/ˈnɒlɪdʒ/", cn: "知识", type: "n." },
  { en: "language", phonetic: "/ˈlæŋɡwɪdʒ/", cn: "语言", type: "n." },
  { en: "machine", phonetic: "/məˈʃiːn/", cn: "机器", type: "n." },
  { en: "manage", phonetic: "/ˈmænɪdʒ/", cn: "管理；设法做到", type: "v." },
  { en: "material", phonetic: "/məˈtɪəriəl/", cn: "材料；物质", type: "n." },
  { en: "memory", phonetic: "/ˈmeməri/", cn: "记忆；回忆", type: "n." },
  { en: "mention", phonetic: "/ˈmenʃn/", cn: "提到；提及", type: "v." },
  { en: "message", phonetic: "/ˈmesɪdʒ/", cn: "消息；信息", type: "n." },
  { en: "million", phonetic: "/ˈmɪljən/", cn: "百万", type: "num." },
  { en: "miracle", phonetic: "/ˈmɪrəkl/", cn: "奇迹", type: "n." },
  { en: "mystery", phonetic: "/ˈmɪstri/", cn: "神秘；奥秘", type: "n." },
  { en: "natural", phonetic: "/ˈnætʃrəl/", cn: "自然的", type: "adj." },
  { en: "necessary", phonetic: "/ˈnesəsəri/", cn: "必要的", type: "adj." },
  { en: "neighbor", phonetic: "/ˈneɪbə(r)/", cn: "邻居", type: "n." },
  { en: "notice", phonetic: "/ˈnəʊtɪs/", cn: "注意；通知", type: "v./n." },
  { en: "opinion", phonetic: "/əˈpɪnjən/", cn: "意见；看法", type: "n." },
  { en: "opposite", phonetic: "/ˈɒpəzɪt/", cn: "相反的；对面的", type: "adj./n." },
  { en: "ordinary", phonetic: "/ˈɔːdnri/", cn: "普通的；平常的", type: "adj." },
  { en: "organize", phonetic: "/ˈɔːɡənaɪz/", cn: "组织", type: "v." },
  { en: "passenger", phonetic: "/ˈpæsɪndʒə(r)/", cn: "乘客", type: "n." },
  { en: "patient", phonetic: "/ˈpeɪʃnt/", cn: "耐心的；病人", type: "adj./n." },
  { en: "perfect", phonetic: "/ˈpɜːfɪkt/", cn: "完美的", type: "adj." },
  { en: "pleasure", phonetic: "/ˈpleʒə(r)/", cn: "愉快；快乐", type: "n." },
  { en: "popular", phonetic: "/ˈpɒpjələ(r)/", cn: "流行的；受欢迎的", type: "adj." },
  { en: "possible", phonetic: "/ˈpɒsəbl/", cn: "可能的", type: "adj." },
  { en: "practice", phonetic: "/ˈpræktɪs/", cn: "练习；实践", type: "n./v." },
  { en: "prepare", phonetic: "/prɪˈpeə(r)/", cn: "准备", type: "v." },
  { en: "pressure", phonetic: "/ˈpreʃə(r)/", cn: "压力", type: "n." },
  { en: "probably", phonetic: "/ˈprɒbəbli/", cn: "大概；很可能", type: "adv." },
  { en: "progress", phonetic: "/ˈprəʊɡres/", cn: "进步；进展", type: "n./v." },
  { en: "protect", phonetic: "/prəˈtekt/", cn: "保护", type: "v." },
  { en: "proud", phonetic: "/praʊd/", cn: "骄傲的；自豪的", type: "adj." },
  { en: "provide", phonetic: "/prəˈvaɪd/", cn: "提供", type: "v." },
  { en: "purpose", phonetic: "/ˈpɜːpəs/", cn: "目的", type: "n." },
  { en: "quality", phonetic: "/ˈkwɒləti/", cn: "质量；品质", type: "n." },
  { en: "realize", phonetic: "/ˈriːəlaɪz/", cn: "意识到；实现", type: "v." },
  { en: "receive", phonetic: "/rɪˈsiːv/", cn: "收到；接收", type: "v." },
  { en: "recognize", phonetic: "/ˈrekəɡnaɪz/", cn: "认出；识别", type: "v." },
  { en: "recommend", phonetic: "/ˌrekəˈmend/", cn: "推荐", type: "v." },
  { en: "regular", phonetic: "/ˈreɡjələ(r)/", cn: "定期的；有规律的", type: "adj." },
  { en: "remember", phonetic: "/rɪˈmembə(r)/", cn: "记住；记得", type: "v." },
  { en: "remind", phonetic: "/rɪˈmaɪnd/", cn: "提醒；使想起", type: "v." },
  { en: "research", phonetic: "/rɪˈsɜːtʃ/", cn: "研究；调查", type: "n./v." },
  { en: "respect", phonetic: "/rɪˈspekt/", cn: "尊重", type: "n./v." },
  { en: "responsible", phonetic: "/rɪˈspɒnsəbl/", cn: "负责的", type: "adj." },
  { en: "result", phonetic: "/rɪˈzʌlt/", cn: "结果", type: "n." },
  { en: "safety", phonetic: "/ˈseɪfti/", cn: "安全", type: "n." },
  { en: "satisfy", phonetic: "/ˈsætɪsfaɪ/", cn: "满足；使满意", type: "v." },
  { en: "scientist", phonetic: "/ˈsaɪəntɪst/", cn: "科学家", type: "n." },
  { en: "secret", phonetic: "/ˈsiːkrət/", cn: "秘密；秘诀", type: "n./adj." },
  { en: "similar", phonetic: "/ˈsɪmələ(r)/", cn: "相似的", type: "adj." },
  { en: "society", phonetic: "/səˈsaɪəti/", cn: "社会", type: "n." },
  { en: "solution", phonetic: "/səˈluːʃn/", cn: "解决方案", type: "n." },
  { en: "special", phonetic: "/ˈspeʃl/", cn: "特别的", type: "adj." },
  { en: "standard", phonetic: "/ˈstændəd/", cn: "标准", type: "n./adj." },
  { en: "strength", phonetic: "/streŋθ/", cn: "力量；优势", type: "n." },
  { en: "success", phonetic: "/səkˈses/", cn: "成功", type: "n." },
  { en: "suggest", phonetic: "/səˈdʒest/", cn: "建议", type: "v." },
  { en: "support", phonetic: "/səˈpɔːt/", cn: "支持", type: "v./n." },
  { en: "surface", phonetic: "/ˈsɜːfɪs/", cn: "表面", type: "n." },
  { en: "technology", phonetic: "/tekˈnɒlədʒi/", cn: "技术", type: "n." },
  { en: "temperature", phonetic: "/ˈtemprətʃə(r)/", cn: "温度", type: "n." },
  { en: "terrible", phonetic: "/ˈterəbl/", cn: "可怕的；糟糕的", type: "adj." },
  { en: "through", phonetic: "/θruː/", cn: "穿过；通过", type: "prep." },
  { en: "tradition", phonetic: "/trəˈdɪʃn/", cn: "传统", type: "n." },
  { en: "treasure", phonetic: "/ˈtreʒə(r)/", cn: "宝藏；珍爱", type: "n./v." },
  { en: "understand", phonetic: "/ˌʌndəˈstænd/", cn: "理解；明白", type: "v." },
  { en: "valuable", phonetic: "/ˈvæljuəbl/", cn: "有价值的", type: "adj." },
  { en: "various", phonetic: "/ˈveəriəs/", cn: "各种各样的", type: "adj." },
  { en: "volunteer", phonetic: "/ˌvɒlənˈtɪə(r)/", cn: "志愿者", type: "n./v." },
  { en: "wonderful", phonetic: "/ˈwʌndəf(ə)l/", cn: "精彩的；极好的", type: "adj." },
  { en: "achievement", phonetic: "/əˈtʃiːvmənt/", cn: "成就；成绩", type: "n." },
  { en: "announce", phonetic: "/əˈnaʊns/", cn: "宣布；宣告", type: "v." },
  { en: "appreciate", phonetic: "/əˈpriːʃieɪt/", cn: "欣赏；感激", type: "v." },
  { en: "available", phonetic: "/əˈveɪləbl/", cn: "可用的；有空的", type: "adj." },
  { en: "candidate", phonetic: "/ˈkændɪdət/", cn: "候选人；应试者", type: "n." },
  { en: "ceremony", phonetic: "/ˈserəməni/", cn: "典礼；仪式", type: "n." },
  { en: "charity", phonetic: "/ˈtʃærəti/", cn: "慈善；慈善机构", type: "n." },
  { en: "collection", phonetic: "/kəˈlekʃn/", cn: "收藏品；收集", type: "n." },
  { en: "companion", phonetic: "/kəmˈpæniən/", cn: "同伴；伙伴", type: "n." },
  { en: "competition", phonetic: "/ˌkɒmpəˈtɪʃn/", cn: "比赛；竞争", type: "n." },
  { en: "condition", phonetic: "/kənˈdɪʃn/", cn: "条件；状况", type: "n." },
  { en: "conversation", phonetic: "/ˌkɒnvəˈseɪʃn/", cn: "对话；交谈", type: "n." },
  { en: "deliver", phonetic: "/dɪˈlɪvə(r)/", cn: "递送；发表", type: "v." },
  { en: "determine", phonetic: "/dɪˈtɜːmɪn/", cn: "决定；确定", type: "v." },
  { en: "disappear", phonetic: "/ˌdɪsəˈpɪə(r)/", cn: "消失", type: "v." },
  { en: "electricity", phonetic: "/ɪˌlekˈtrɪsəti/", cn: "电；电力", type: "n." },
  { en: "emergency", phonetic: "/iˈmɜːdʒənsi/", cn: "紧急情况", type: "n." },
  { en: "equipment", phonetic: "/ɪˈkwɪpmənt/", cn: "设备；装备", type: "n." },
  { en: "expression", phonetic: "/ɪkˈspreʃn/", cn: "表达；表情", type: "n." },
  { en: "friendship", phonetic: "/ˈfrendʃɪp/", cn: "友谊", type: "n." },
  { en: "gradually", phonetic: "/ˈɡrædʒuəli/", cn: "逐渐地", type: "adv." },
  { en: "guarantee", phonetic: "/ˌɡærənˈtiː/", cn: "保证；担保", type: "v./n." },
  { en: "immediately", phonetic: "/ɪˈmiːdiətli/", cn: "立刻；马上", type: "adv." },
  { en: "instrument", phonetic: "/ˈɪnstrəmənt/", cn: "乐器；工具", type: "n." },
  { en: "laboratory", phonetic: "/ləˈbɒrətri/", cn: "实验室", type: "n." },
  { en: "literature", phonetic: "/ˈlɪtrətʃə(r)/", cn: "文学", type: "n." },
  { en: "opportunity", phonetic: "/ˌɒpəˈtjuːnəti/", cn: "机会", type: "n." },
  { en: "performance", phonetic: "/pəˈfɔːməns/", cn: "表演；表现", type: "n." },
  { en: "phenomenon", phonetic: "/fɪˈnɒmɪnən/", cn: "现象", type: "n." },
  { en: "population", phonetic: "/ˌpɒpjuˈleɪʃn/", cn: "人口", type: "n." },
  { en: "precious", phonetic: "/ˈpreʃəs/", cn: "珍贵的", type: "adj." },
  { en: "prevent", phonetic: "/prɪˈvent/", cn: "阻止；预防", type: "v." },
  { en: "pronounce", phonetic: "/prəˈnaʊns/", cn: "发音", type: "v." },
  { en: "reference", phonetic: "/ˈrefrəns/", cn: "参考；提及", type: "n." },
  { en: "relationship", phonetic: "/rɪˈleɪʃnʃɪp/", cn: "关系", type: "n." },
  { en: "requirement", phonetic: "/rɪˈkwaɪəmənt/", cn: "要求；必要条件", type: "n." },
  { en: "separate", phonetic: "/ˈsepəreɪt/", cn: "分开的；分离", type: "adj./v." },
  { en: "significant", phonetic: "/sɪɡˈnɪfɪkənt/", cn: "重要的；有意义的", type: "adj." },
  { en: "situation", phonetic: "/ˌsɪtʃuˈeɪʃn/", cn: "情况；形势", type: "n." },
  { en: "structure", phonetic: "/ˈstrʌktʃə(r)/", cn: "结构", type: "n." },
  { en: "succeed", phonetic: "/səkˈsiːd/", cn: "成功", type: "v." },
  { en: "symbol", phonetic: "/ˈsɪmbl/", cn: "符号；象征", type: "n." },
  { en: "university", phonetic: "/ˌjuːnɪˈvɜːsəti/", cn: "大学", type: "n." },
  { en: "vegetable", phonetic: "/ˈvedʒtəbl/", cn: "蔬菜", type: "n." }
];

// ==================== 游戏状态 ====================
const MAX_LEVEL = 10;
const gameState = {
  playerName: '',
  score: 0,
  streak: 0,
  bestStreak: 0,
  totalQuestions: 0,
  totalCorrect: 0,
  treeLevel: 0,
  currentWord: null,
  options: [],
  isAnswering: false,
  usedWords: [],
  history: []
};

// ==================== DOM引用 ====================
const dom = {
  startScreen: document.getElementById('startScreen'),
  gameScreen: document.getElementById('gameScreen'),
  nickname: document.getElementById('nickname'),
  btnStart: document.getElementById('btnStart'),
  playerNameDisplay: document.getElementById('playerNameDisplay'),
  btnHistory: document.getElementById('btnHistory'),
  btnReset: document.getElementById('btnReset'),
  treeCanvas: document.getElementById('treeCanvas'),
  growthBar: document.getElementById('growthBar'),
  growthLabel: document.getElementById('growthLabel'),
  scoreDisplay: document.getElementById('scoreDisplay'),
  streakDisplay: document.getElementById('streakDisplay'),
  accuracyDisplay: document.getElementById('accuracyDisplay'),
  questionType: document.getElementById('questionType'),
  questionWord: document.getElementById('questionWord'),
  questionPhonetic: document.getElementById('questionPhonetic'),
  btnSpeak: document.getElementById('btnSpeak'),
  optionsGrid: document.getElementById('optionsGrid'),
  feedbackArea: document.getElementById('feedbackArea'),
  historyModal: document.getElementById('historyModal'),
  historyList: document.getElementById('historyList'),
  histTotalQuestions: document.getElementById('histTotalQuestions'),
  histTotalCorrect: document.getElementById('histTotalCorrect'),
  histBestStreak: document.getElementById('histBestStreak'),
  histTreeLevel: document.getElementById('histTreeLevel'),
  milestoneModal: document.getElementById('milestoneModal'),
  milestoneIcon: document.getElementById('milestoneIcon'),
  milestoneTitle: document.getElementById('milestoneTitle'),
  milestoneMsg: document.getElementById('milestoneMsg'),
  particleCanvas: document.getElementById('particleCanvas')
};

// ==================== 粒子效果 ====================
const pCtx = dom.particleCanvas.getContext('2d');
let particles = [];
let animFrameId = null;

function resizeParticleCanvas() {
  dom.particleCanvas.width = window.innerWidth;
  dom.particleCanvas.height = window.innerHeight;
}

function spawnParticles(x, y, count, color, emoji) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 6,
      vy: -Math.random() * 6 - 3,
      life: 1,
      decay: 0.015 + Math.random() * 0.025,
      size: 8 + Math.random() * 10,
      color,
      emoji
    });
  }
  if (!animFrameId) animateParticles();
}

function animateParticles() {
  pCtx.clearRect(0, 0, dom.particleCanvas.width, dom.particleCanvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.1; // gravity
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    pCtx.globalAlpha = p.life;
    if (p.emoji) {
      pCtx.font = `${p.size * 2}px serif`;
      pCtx.fillText(p.emoji, p.x - p.size, p.y - p.size);
    } else {
      pCtx.fillStyle = p.color;
      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      pCtx.fill();
    }
  }
  pCtx.globalAlpha = 1;
  if (particles.length > 0) {
    animFrameId = requestAnimationFrame(animateParticles);
  } else {
    animFrameId = null;
  }
}

function spawnCorrectEffect(btnEl) {
  const rect = btnEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  spawnParticles(cx, cy, 12, '#4ade80', '🌿');
  setTimeout(() => spawnParticles(cx, cy - 20, 6, '#22c55e', '✨'), 150);
}

function spawnTreeGrowEffect() {
  const canvasRect = dom.treeCanvas.getBoundingClientRect();
  const cx = canvasRect.left + canvasRect.width / 2;
  const cy = canvasRect.top + canvasRect.height / 2;
  spawnParticles(cx, cy, 8, '#fbbf24', '⭐');
  spawnParticles(cx, cy + 30, 6, '#f9a8d4', '🌸');
}

function spawnWrongEffect(btnEl) {
  const rect = btnEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  spawnParticles(cx, cy, 8, '#ef4444', '💧');
}

// ==================== 音效 (Web Audio API) ====================
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playBeep(freq, duration, type = 'sine') {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = 0.08;
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

function soundCorrect() {
  playBeep(523, 0.12);
  setTimeout(() => playBeep(659, 0.12), 100);
  setTimeout(() => playBeep(784, 0.2), 200);
}

function soundWrong() {
  playBeep(200, 0.25, 'square');
}

function soundLevelUp() {
  playBeep(523, 0.1);
  setTimeout(() => playBeep(659, 0.1), 80);
  setTimeout(() => playBeep(784, 0.1), 160);
  setTimeout(() => playBeep(1047, 0.3), 240);
}

function soundClick() {
  playBeep(800, 0.05);
}

// ==================== 语音朗读 ====================
function speakWord(word) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    utterance.pitch = 1;
    // 尝试选英语语音
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find(v => v.lang.startsWith('en'));
    if (enVoice) utterance.voice = enVoice;
    window.speechSynthesis.speak(utterance);
  }
}

// ==================== 小树绘制 ====================
let targetTreeLevel = 0;
let displayTreeLevel = 0;
let treeAnimator = null;

function drawTree(level) {
  const canvas = dom.treeCanvas;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // 天空渐变
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#c9e8ff');
  skyGrad.addColorStop(0.6, '#e8f4fd');
  skyGrad.addColorStop(1, '#d4ecc8');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // 太阳
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.arc(240, 50, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(240, 50, 22, 0, Math.PI * 2);
  ctx.fill();

  // 地面
  const groundY = h - 25;
  ctx.fillStyle = '#c8b87c';
  ctx.fillRect(0, groundY, w, 6);
  ctx.fillStyle = '#a8d5a2';
  ctx.fillRect(0, groundY + 2, w, 25);

  // 小草装饰
  ctx.fillStyle = '#7bc67e';
  for (let i = 0; i < 10; i++) {
    const gx = 20 + i * 30;
    ctx.beginPath();
    ctx.moveTo(gx, groundY);
    ctx.quadraticCurveTo(gx + 4, groundY - 8, gx + 8, groundY);
    ctx.quadraticCurveTo(gx + 4, groundY - 5, gx, groundY);
    ctx.fill();
  }

  const ratio = level / MAX_LEVEL;
  const cx = w / 2;

  if (level === 0) {
    // 小种子
    ctx.fillStyle = '#8B6914';
    ctx.beginPath();
    ctx.ellipse(cx, groundY - 3, 6, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.arc(cx, groundY - 8, 3, 0, Math.PI * 2);
    ctx.fill();
    drawGroundDetails(ctx, cx, groundY, w);
    return;
  }

  // 树干
  const trunkBottomW = 8 + ratio * 18;
  const trunkTopW = 4 + ratio * 10;
  const trunkH = 40 + ratio * 130;

  ctx.fillStyle = '#8B6914';
  ctx.beginPath();
  ctx.moveTo(cx - trunkBottomW / 2, groundY);
  ctx.lineTo(cx - trunkTopW / 2, groundY - trunkH);
  ctx.lineTo(cx + trunkTopW / 2, groundY - trunkH);
  ctx.lineTo(cx + trunkBottomW / 2, groundY);
  ctx.closePath();
  ctx.fill();

  // 树干纹理
  ctx.strokeStyle = '#6B4F12';
  ctx.lineWidth = 1;
  ctx.stroke();

  if (level >= 2 && level < 8) {
    // 树枝
    const branchY = groundY - trunkH * 0.55;
    ctx.strokeStyle = '#7a5a10';
    ctx.lineWidth = 3 + ratio * 2;
    ctx.beginPath();
    ctx.moveTo(cx, branchY);
    ctx.quadraticCurveTo(cx - 30 - ratio * 10, branchY - 15 - ratio * 5, cx - 45 - ratio * 15, branchY - 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, branchY + 8);
    ctx.quadraticCurveTo(cx + 30 + ratio * 10, branchY - 10 - ratio * 5, cx + 45 + ratio * 15, branchY);
    ctx.stroke();
  }

  // 树冠
  const canopyCenterY = groundY - trunkH - 5 - ratio * 10;
  const canopySize = 18 + ratio * 38;

  const greens = ['#166534', '#15803d', '#16a34a', '#22c55e', '#4ade80', '#86efac'];

  // 大团树叶
  const mainLeaves = 3 + Math.floor(ratio * 10);
  for (let i = 0; i < mainLeaves; i++) {
    const angle = (i / mainLeaves) * Math.PI * 2 + ratio * 0.5;
    const dist = canopySize * 0.55;
    const lx = cx + Math.cos(angle) * dist;
    const ly = canopyCenterY + Math.sin(angle) * dist * 0.65;
    const r = canopySize * (0.45 + 0.3 * (i % 3) / 3);

    ctx.fillStyle = greens[i % greens.length];
    ctx.beginPath();
    ctx.arc(lx, ly, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 中央大团
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.arc(cx - 2, canopyCenterY - 3, canopySize * 0.65, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.arc(cx + 5, canopyCenterY + 2, canopySize * 0.55, 0, Math.PI * 2);
  ctx.fill();

  // 高光点
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.beginPath();
  ctx.arc(cx - canopySize * 0.15, canopyCenterY - canopySize * 0.2, canopySize * 0.2, 0, Math.PI * 2);
  ctx.fill();

  // 花 (level 7+)
  if (level >= 7) {
    const flowerCount = (level - 6) * 3;
    for (let i = 0; i < flowerCount; i++) {
      const a = (i / flowerCount) * Math.PI * 2;
      const d = canopySize * (0.5 + 0.35 * Math.random());
      const fx = cx + Math.cos(a) * d;
      const fy = canopyCenterY + Math.sin(a) * d * 0.55 - 5;

      // 花瓣
      const petalColors = ['#f9a8d4', '#fda4af', '#fde68a', '#fef3c7'];
      ctx.fillStyle = petalColors[i % 4];
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2;
        const px = fx + Math.cos(pa) * 5;
        const py = fy + Math.sin(pa) * 5;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      // 花心
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 装饰：小鸟 (level 8+)
  if (level >= 8) {
    const birdX = cx - 90 - ratio * 10;
    const birdY = canopyCenterY - 20;
    ctx.fillStyle = '#f87171';
    ctx.beginPath();
    ctx.arc(birdX, birdY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fca5a5';
    ctx.beginPath();
    ctx.arc(birdX + 3, birdY + 2, 3, 0, Math.PI * 2);
    ctx.fill();
    // 翅膀
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.ellipse(birdX + 8, birdY - 4, 8, 4, 0.3, 0, Math.PI * 2);
    ctx.fill();
    // 眼睛
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.arc(birdX + 2, birdY - 1, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  drawGroundDetails(ctx, cx, groundY, w);
}

function drawGroundDetails(ctx, cx, groundY, w) {
  // 小花
  const flowerColors = ['#fde68a', '#f9a8d4', '#c4b5fd'];
  for (let i = 0; i < 3; i++) {
    const fx = w * 0.15 + i * w * 0.35;
    ctx.fillStyle = '#7bc67e';
    ctx.fillRect(fx - 1, groundY - 10, 2, 10);
    ctx.fillStyle = flowerColors[i];
    ctx.beginPath();
    ctx.arc(fx, groundY - 12, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function animateTreeTo(targetLevel) {
  targetTreeLevel = Math.max(0, Math.min(MAX_LEVEL, targetLevel));
  if (treeAnimator) cancelAnimationFrame(treeAnimator);

  function step() {
    const diff = targetTreeLevel - displayTreeLevel;
    if (Math.abs(diff) < 0.05) {
      displayTreeLevel = targetTreeLevel;
      drawTree(Math.round(displayTreeLevel));
      treeAnimator = null;
      return;
    }
    displayTreeLevel += diff * 0.15;
    drawTree(Math.round(displayTreeLevel));
    treeAnimator = requestAnimationFrame(step);
  }
  treeAnimator = requestAnimationFrame(step);
}

function updateGrowthBar() {
  const ratio = (gameState.treeLevel / MAX_LEVEL) * 100;
  dom.growthBar.style.width = ratio + '%';

  const labels = [
    'Lv.0 小种子', 'Lv.1 小嫩芽', 'Lv.2 小树苗', 'Lv.3 成长中',
    'Lv.4 抽新枝', 'Lv.5 初长成', 'Lv.6 枝繁叶茂', 'Lv.7 花苞初现',
    'Lv.8 繁花点点', 'Lv.9 硕果累累', 'Lv.10 参天大树🎉'
  ];
  dom.growthLabel.textContent = labels[gameState.treeLevel] || `Lv.${gameState.treeLevel}`;
}

// ==================== 答题逻辑 ====================
let questionMode = 'en2cn'; // 'en2cn' 或 'cn2en'

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuestion() {
  // 如果所有单词都用过了，重置
  if (gameState.usedWords.length >= WORD_BANK.length) {
    gameState.usedWords = [];
  }

  // 选一个没用过的单词
  const available = WORD_BANK.filter(w => !gameState.usedWords.find(u => u.en === w.en));
  const word = available[Math.floor(Math.random() * available.length)];
  gameState.currentWord = word;
  gameState.usedWords.push(word);

  // 随机出题模式
  questionMode = Math.random() > 0.5 ? 'en2cn' : 'cn2en';

  // 生成干扰项
  const otherWords = WORD_BANK.filter(w => w.en !== word.en);
  const distractors = shuffleArray(otherWords).slice(0, 3);
  const allOptions = shuffleArray([word, ...distractors]);
  gameState.options = allOptions;

  // 更新UI
  if (questionMode === 'en2cn') {
    dom.questionType.textContent = '选出正确的中文意思 ✏️';
    dom.questionWord.textContent = word.en;
    dom.questionPhonetic.textContent = word.phonetic;
    dom.questionWord.style.fontSize = '32px';
  } else {
    dom.questionType.textContent = '选出正确的英文单词 ✏️';
    dom.questionWord.textContent = word.cn;
    dom.questionPhonetic.textContent = `[${word.type || ''}]`;
    dom.questionWord.style.fontSize = '28px';
  }

  // 渲染选项
  const optionBtns = dom.optionsGrid.querySelectorAll('.btn-option');
  optionBtns.forEach((btn, i) => {
    btn.className = 'btn-option';
    if (questionMode === 'en2cn') {
      btn.textContent = allOptions[i].cn;
    } else {
      btn.textContent = allOptions[i].en;
    }
  });

  dom.feedbackArea.textContent = '';
  dom.feedbackArea.className = 'feedback-area';
  gameState.isAnswering = true;
}

function checkAnswer(selectedIndex) {
  if (!gameState.isAnswering) return;
  gameState.isAnswering = false;

  const optionBtns = dom.optionsGrid.querySelectorAll('.btn-option');
  const selectedWord = gameState.options[selectedIndex];
  const isCorrect = selectedWord.en === gameState.currentWord.en;

  gameState.totalQuestions++;

  // 标记正确/错误选项
  optionBtns.forEach((btn, i) => {
    btn.classList.add('disabled');
    if (gameState.options[i].en === gameState.currentWord.en) {
      btn.classList.add('correct');
    }
    if (i === selectedIndex && !isCorrect) {
      btn.classList.add('wrong');
    }
  });

  if (isCorrect) {
    gameState.score += 10;
    gameState.totalCorrect++;
    gameState.streak++;
    if (gameState.streak > gameState.bestStreak) {
      gameState.bestStreak = gameState.streak;
    }

    // 小树成长
    if (gameState.treeLevel < MAX_LEVEL) {
      gameState.treeLevel++;
      animateTreeTo(gameState.treeLevel);
      updateGrowthBar();

      // 里程碑检测
      if (gameState.treeLevel === 3) showMilestone('🌿', '树苗长出来啦！', '继续加油，让它长得更高~');
      if (gameState.treeLevel === 5) showMilestone('🌳', '小树初长成！', '已经有一半高了，真厉害！');
      if (gameState.treeLevel === 8) showMilestone('🌸', '花苞绽放！', '你的小树开花啦，太美了~');
      if (gameState.treeLevel === 10) showMilestone('🎉', '参天大树！', '你就是单词王！小树已经头顶蓝天啦~');

      if (gameState.treeLevel === 3 || gameState.treeLevel === 5 || gameState.treeLevel === 8 || gameState.treeLevel === 10) {
        soundLevelUp();
        spawnTreeGrowEffect();
      }
    }

    // 特效
    const selectedBtn = optionBtns[selectedIndex];
    spawnCorrectEffect(selectedBtn);
    soundCorrect();

    // 连对奖励
    if (gameState.streak >= 5 && gameState.streak % 5 === 0) {
      gameState.score += 5; // 连对5的倍数额外加分
      dom.feedbackArea.textContent = `🔥 ${gameState.streak}连对！奖励+5分！`;
      dom.feedbackArea.className = 'feedback-area correct-fb';
    } else {
      const encouragements = ['答对啦！+10分 ✨', '真棒！👏', '太厉害了！🌟', '又对了！🎯', '继续保持！💪'];
      dom.feedbackArea.textContent = encouragements[Math.floor(Math.random() * encouragements.length)];
      dom.feedbackArea.className = 'feedback-area correct-fb';
    }
  } else {
    gameState.streak = 0;

    // 小树倒退
    if (gameState.treeLevel > 0) {
      gameState.treeLevel--;
      animateTreeTo(gameState.treeLevel);
      updateGrowthBar();
    }

    // 特效
    const selectedBtn = optionBtns[selectedIndex];
    spawnWrongEffect(selectedBtn);
    soundWrong();

    dom.feedbackArea.textContent = `答错啦~ 正确答案是：${gameState.currentWord.cn}`;
    dom.feedbackArea.className = 'feedback-area wrong-fb';
  }

  // 更新分数显示
  updateStats();
  saveGame();

  // 延迟出下一题
  setTimeout(() => {
    generateQuestion();
  }, 1800);
}

function updateStats() {
  dom.scoreDisplay.textContent = gameState.score;
  dom.streakDisplay.textContent = gameState.streak;
  const acc = gameState.totalQuestions > 0
    ? Math.round((gameState.totalCorrect / gameState.totalQuestions) * 100)
    : 0;
  dom.accuracyDisplay.textContent = acc + '%';

  // 动画
  dom.scoreDisplay.classList.remove('pulse');
  void dom.scoreDisplay.offsetWidth;
  dom.scoreDisplay.classList.add('pulse');
}

// ==================== 里程碑弹窗 ====================
function showMilestone(icon, title, msg) {
  dom.milestoneIcon.textContent = icon;
  dom.milestoneTitle.textContent = title;
  dom.milestoneMsg.textContent = msg;
  dom.milestoneModal.style.display = 'flex';
  setTimeout(() => {
    dom.milestoneModal.style.display = 'none';
  }, 2500);
}

// ==================== 存储 ====================
const STORAGE_KEY = 'treeword_game_data';

function saveGame() {
  const data = {
    playerName: gameState.playerName,
    score: gameState.score,
    bestStreak: gameState.bestStreak,
    totalQuestions: gameState.totalQuestions,
    totalCorrect: gameState.totalCorrect,
    treeLevel: gameState.treeLevel,
    history: gameState.history
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadGame() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return false;
  try {
    const data = JSON.parse(raw);
    gameState.playerName = data.playerName || '';
    gameState.score = data.score || 0;
    gameState.bestStreak = data.bestStreak || 0;
    gameState.totalQuestions = data.totalQuestions || 0;
    gameState.totalCorrect = data.totalCorrect || 0;
    gameState.treeLevel = data.treeLevel || 0;
    gameState.history = data.history || [];
    return true;
  } catch (e) {
    return false;
  }
}

function clearGameData() {
  localStorage.removeItem(STORAGE_KEY);
  gameState.score = 0;
  gameState.bestStreak = 0;
  gameState.totalQuestions = 0;
  gameState.totalCorrect = 0;
  gameState.treeLevel = 0;
  gameState.streak = 0;
  gameState.history = [];
  gameState.usedWords = [];
  updateGrowthBar();
  updateStats();
  animateTreeTo(0);
  generateQuestion();
}

function addHistoryRecord() {
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  gameState.history.unshift({
    date: dateStr,
    score: gameState.score,
    accuracy: gameState.totalQuestions > 0 ? Math.round((gameState.totalCorrect / gameState.totalQuestions) * 100) : 0,
    treeLevel: gameState.treeLevel,
    totalQuestions: gameState.totalQuestions,
    totalCorrect: gameState.totalCorrect
  });
  // 只保留最近50条
  if (gameState.history.length > 50) gameState.history = gameState.history.slice(0, 50);
}

// ==================== 历史记录弹窗 ====================
function showHistory() {
  dom.histTotalQuestions.textContent = gameState.totalQuestions;
  dom.histTotalCorrect.textContent = gameState.totalCorrect;
  dom.histBestStreak.textContent = gameState.bestStreak;
  dom.histTreeLevel.textContent = 'Lv.' + gameState.treeLevel;

  dom.historyList.innerHTML = '';
  if (gameState.history.length === 0) {
    dom.historyList.innerHTML = '<p class="history-empty">还没有记录哦，快去答题吧~ 🌱</p>';
  } else {
    gameState.history.forEach(h => {
      const div = document.createElement('div');
      div.className = 'history-item';
      div.innerHTML = `
        <div>
          <span class="history-date">${h.date}</span>
          <span style="margin-left:8px;color:#666;">答${h.totalQuestions}题 对${h.totalCorrect}</span>
        </div>
        <span class="history-score">${h.score}分 | Lv.${h.treeLevel} | ${h.accuracy}%</span>
      `;
      dom.historyList.appendChild(div);
    });
  }

  dom.historyModal.style.display = 'flex';
}

function hideHistory() {
  dom.historyModal.style.display = 'none';
}

// ==================== 事件绑定 ====================
dom.btnStart.addEventListener('click', () => {
  const name = dom.nickname.value.trim() || '同学';
  gameState.playerName = name;
  dom.playerNameDisplay.textContent = '👤 ' + name;

  // 尝试加载存档
  const hasSave = loadGame();
  if (hasSave && gameState.playerName !== name) {
    // 不同用户，重置
    gameState.playerName = name;
    gameState.score = 0;
    gameState.bestStreak = 0;
    gameState.totalQuestions = 0;
    gameState.totalCorrect = 0;
    gameState.treeLevel = 0;
    gameState.streak = 0;
    gameState.history = [];
  } else if (!hasSave) {
    gameState.playerName = name;
  }

  soundClick();
  dom.startScreen.style.display = 'none';
  dom.gameScreen.style.display = 'block';
  updateGrowthBar();
  updateStats();
  displayTreeLevel = gameState.treeLevel;
  targetTreeLevel = gameState.treeLevel;
  drawTree(gameState.treeLevel);
  generateQuestion();
  resizeParticleCanvas();
});

// 回车键开始
dom.nickname.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') dom.btnStart.click();
});

dom.optionsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-option');
  if (!btn || !gameState.isAnswering) return;
  const index = parseInt(btn.dataset.index);
  checkAnswer(index);
});

dom.btnSpeak.addEventListener('click', () => {
  if (gameState.currentWord) {
    speakWord(gameState.currentWord.en);
  }
  soundClick();
});

dom.btnHistory.addEventListener('click', () => {
  showHistory();
  soundClick();
});

dom.btnReset.addEventListener('click', () => {
  if (confirm('确定要重新开始吗？你的小树和分数都会归零哦~')) {
    // 保存当前记录
    addHistoryRecord();
    clearGameData();
    saveGame();
  }
  soundClick();
});

dom.btnCloseModal.addEventListener('click', hideHistory);
dom.btnCloseModal2.addEventListener('click', hideHistory);
dom.btnClearHistory.addEventListener('click', () => {
  if (confirm('确定清空所有历史记录吗？')) {
    gameState.history = [];
    saveGame();
    showHistory();
  }
  soundClick();
});

dom.historyModal.addEventListener('click', (e) => {
  if (e.target === dom.historyModal) hideHistory();
});

dom.milestoneModal.addEventListener('click', (e) => {
  if (e.target === dom.milestoneModal) {
    dom.milestoneModal.style.display = 'none';
  }
});

dom.btnMilestoneClose.addEventListener('click', () => {
  dom.milestoneModal.style.display = 'none';
});

// 窗口大小调整
window.addEventListener('resize', () => {
  resizeParticleCanvas();
  drawTree(Math.round(displayTreeLevel));
});

// 页面关闭前保存记录
window.addEventListener('beforeunload', () => {
  addHistoryRecord();
  saveGame();
});

// 预加载语音
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

// ==================== 初始化 ====================
function init() {
  resizeParticleCanvas();
  // 初始绘制小树
  displayTreeLevel = 0;
  drawTree(0);

  // 如果有localStorage存档，预填名字
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const data = JSON.parse(raw);
      if (data.playerName) {
        dom.nickname.value = data.playerName;
      }
    } catch (e) {}
  }
}

init();

console.log('🌱 小树单词成长记 已就绪！');
console.log('📚 题库数量：' + WORD_BANK.length + ' 个单词');
console.log('📊 数据存储：localStorage');
console.log('🎨 小树等级：0-10级');
console.log('✨ 祝你学习愉快！');
