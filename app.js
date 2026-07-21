// ==================== 外研版 六、七年级 词汇题库 ====================
const WORD_BANK = [
  // ===== 六年级基础词汇 =====
  { en: "hello", phonetic: "/həˈləʊ/", cn: "你好", level: 6 },
  { en: "goodbye", phonetic: "/ɡʊdˈbaɪ/", cn: "再见", level: 6 },
  { en: "morning", phonetic: "/ˈmɔːnɪŋ/", cn: "早晨；上午", level: 6 },
  { en: "afternoon", phonetic: "/ˌɑːftəˈnuːn/", cn: "下午", level: 6 },
  { en: "evening", phonetic: "/ˈiːvnɪŋ/", cn: "晚上", level: 6 },
  { en: "name", phonetic: "/neɪm/", cn: "名字", level: 6 },
  { en: "friend", phonetic: "/frend/", cn: "朋友", level: 6 },
  { en: "teacher", phonetic: "/ˈtiːtʃə(r)/", cn: "老师", level: 6 },
  { en: "student", phonetic: "/ˈstjuːdnt/", cn: "学生", level: 6 },
  { en: "school", phonetic: "/skuːl/", cn: "学校", level: 6 },
  { en: "classroom", phonetic: "/ˈklɑːsruːm/", cn: "教室", level: 6 },
  { en: "book", phonetic: "/bʊk/", cn: "书", level: 6 },
  { en: "pen", phonetic: "/pen/", cn: "钢笔", level: 6 },
  { en: "pencil", phonetic: "/ˈpensl/", cn: "铅笔", level: 6 },
  { en: "ruler", phonetic: "/ˈruːlə(r)/", cn: "尺子", level: 6 },
  { en: "eraser", phonetic: "/ɪˈreɪzə(r)/", cn: "橡皮", level: 6 },
  { en: "schoolbag", phonetic: "/ˈskuːlbæɡ/", cn: "书包", level: 6 },
  { en: "desk", phonetic: "/desk/", cn: "书桌", level: 6 },
  { en: "chair", phonetic: "/tʃeə(r)/", cn: "椅子", level: 6 },
  { en: "door", phonetic: "/dɔː(r)/", cn: "门", level: 6 },
  { en: "window", phonetic: "/ˈwɪndəʊ/", cn: "窗户", level: 6 },
  { en: "blackboard", phonetic: "/ˈblækbɔːd/", cn: "黑板", level: 6 },
  { en: "mother", phonetic: "/ˈmʌðə(r)/", cn: "妈妈", level: 6 },
  { en: "father", phonetic: "/ˈfɑːðə(r)/", cn: "爸爸", level: 6 },
  { en: "brother", phonetic: "/ˈbrʌðə(r)/", cn: "兄弟", level: 6 },
  { en: "sister", phonetic: "/ˈsɪstə(r)/", cn: "姐妹", level: 6 },
  { en: "family", phonetic: "/ˈfæməli/", cn: "家庭", level: 6 },
  { en: "grandpa", phonetic: "/ˈɡrænpɑː/", cn: "爷爷；外公", level: 6 },
  { en: "grandma", phonetic: "/ˈɡrænmɑː/", cn: "奶奶；外婆", level: 6 },
  { en: "uncle", phonetic: "/ˈʌŋkl/", cn: "叔叔；舅舅", level: 6 },
  { en: "apple", phonetic: "/ˈæpl/", cn: "苹果", level: 6 },
  { en: "banana", phonetic: "/bəˈnɑːnə/", cn: "香蕉", level: 6 },
  { en: "orange", phonetic: "/ˈɒrɪndʒ/", cn: "橙子；橙色", level: 6 },
  { en: "bread", phonetic: "/bred/", cn: "面包", level: 6 },
  { en: "milk", phonetic: "/mɪlk/", cn: "牛奶", level: 6 },
  { en: "water", phonetic: "/ˈwɔːtə(r)/", cn: "水", level: 6 },
  { en: "juice", phonetic: "/dʒuːs/", cn: "果汁", level: 6 },
  { en: "egg", phonetic: "/eɡ/", cn: "鸡蛋", level: 6 },
  { en: "rice", phonetic: "/raɪs/", cn: "米饭", level: 6 },
  { en: "noodle", phonetic: "/ˈnuːdl/", cn: "面条", level: 6 },
  { en: "chicken", phonetic: "/ˈtʃɪkɪn/", cn: "鸡肉；小鸡", level: 6 },
  { en: "fish", phonetic: "/fɪʃ/", cn: "鱼", level: 6 },
  { en: "cake", phonetic: "/keɪk/", cn: "蛋糕", level: 6 },
  { en: "red", phonetic: "/red/", cn: "红色的", level: 6 },
  { en: "blue", phonetic: "/bluː/", cn: "蓝色的", level: 6 },
  { en: "green", phonetic: "/ɡriːn/", cn: "绿色的", level: 6 },
  { en: "yellow", phonetic: "/ˈjeləʊ/", cn: "黄色的", level: 6 },
  { en: "black", phonetic: "/blæk/", cn: "黑色的", level: 6 },
  { en: "white", phonetic: "/waɪt/", cn: "白色的", level: 6 },
  { en: "pink", phonetic: "/pɪŋk/", cn: "粉色的", level: 6 },
  { en: "cat", phonetic: "/kæt/", cn: "猫", level: 6 },
  { en: "dog", phonetic: "/dɒɡ/", cn: "狗", level: 6 },
  { en: "bird", phonetic: "/bɜːd/", cn: "鸟", level: 6 },
  { en: "monkey", phonetic: "/ˈmʌŋki/", cn: "猴子", level: 6 },
  { en: "panda", phonetic: "/ˈpændə/", cn: "熊猫", level: 6 },
  { en: "elephant", phonetic: "/ˈelɪfənt/", cn: "大象", level: 6 },
  { en: "tiger", phonetic: "/ˈtaɪɡə(r)/", cn: "老虎", level: 6 },
  { en: "rabbit", phonetic: "/ˈræbɪt/", cn: "兔子", level: 6 },
  { en: "horse", phonetic: "/hɔːs/", cn: "马", level: 6 },
  { en: "head", phonetic: "/hed/", cn: "头", level: 6 },
  { en: "eye", phonetic: "/aɪ/", cn: "眼睛", level: 6 },
  { en: "ear", phonetic: "/ɪə(r)/", cn: "耳朵", level: 6 },
  { en: "nose", phonetic: "/nəʊz/", cn: "鼻子", level: 6 },
  { en: "mouth", phonetic: "/maʊθ/", cn: "嘴巴", level: 6 },
  { en: "hand", phonetic: "/hænd/", cn: "手", level: 6 },
  { en: "foot", phonetic: "/fʊt/", cn: "脚", level: 6 },
  { en: "big", phonetic: "/bɪɡ/", cn: "大的", level: 6 },
  { en: "small", phonetic: "/smɔːl/", cn: "小的", level: 6 },
  { en: "tall", phonetic: "/tɔːl/", cn: "高的", level: 6 },
  { en: "short", phonetic: "/ʃɔːt/", cn: "矮的；短的", level: 6 },
  { en: "long", phonetic: "/lɒŋ/", cn: "长的", level: 6 },
  { en: "new", phonetic: "/njuː/", cn: "新的", level: 6 },
  { en: "old", phonetic: "/əʊld/", cn: "老的；旧的", level: 6 },
  { en: "happy", phonetic: "/ˈhæpi/", cn: "开心的", level: 6 },
  { en: "sad", phonetic: "/sæd/", cn: "难过的", level: 6 },
  { en: "spring", phonetic: "/sprɪŋ/", cn: "春天", level: 6 },
  { en: "summer", phonetic: "/ˈsʌmə(r)/", cn: "夏天", level: 6 },
  { en: "autumn", phonetic: "/ˈɔːtəm/", cn: "秋天", level: 6 },
  { en: "winter", phonetic: "/ˈwɪntə(r)/", cn: "冬天", level: 6 },
  { en: "sunny", phonetic: "/ˈsʌni/", cn: "晴朗的", level: 6 },
  { en: "rainy", phonetic: "/ˈreɪni/", cn: "下雨的", level: 6 },
  { en: "cloudy", phonetic: "/ˈklaʊdi/", cn: "多云的", level: 6 },
  { en: "windy", phonetic: "/ˈwɪndi/", cn: "有风的", level: 6 },
  { en: "Monday", phonetic: "/ˈmʌndeɪ/", cn: "星期一", level: 6 },
  { en: "Tuesday", phonetic: "/ˈtjuːzdeɪ/", cn: "星期二", level: 6 },
  { en: "Wednesday", phonetic: "/ˈwenzdeɪ/", cn: "星期三", level: 6 },
  { en: "Thursday", phonetic: "/ˈθɜːzdeɪ/", cn: "星期四", level: 6 },
  { en: "Friday", phonetic: "/ˈfraɪdeɪ/", cn: "星期五", level: 6 },
  { en: "Saturday", phonetic: "/ˈsætədeɪ/", cn: "星期六", level: 6 },
  { en: "Sunday", phonetic: "/ˈsʌndeɪ/", cn: "星期日", level: 6 },
  { en: "today", phonetic: "/təˈdeɪ/", cn: "今天", level: 6 },
  { en: "tomorrow", phonetic: "/təˈmɒrəʊ/", cn: "明天", level: 6 },
  { en: "yesterday", phonetic: "/ˈjestədeɪ/", cn: "昨天", level: 6 },
  { en: "birthday", phonetic: "/ˈbɜːθdeɪ/", cn: "生日", level: 6 },
  { en: "computer", phonetic: "/kəmˈpjuːtə(r)/", cn: "电脑", level: 6 },
  { en: "telephone", phonetic: "/ˈtelɪfəʊn/", cn: "电话", level: 6 },

  // ===== 七年级词汇 =====
  { en: "library", phonetic: "/ˈlaɪbrəri/", cn: "图书馆", level: 7 },
  { en: "playground", phonetic: "/ˈpleɪɡraʊnd/", cn: "操场", level: 7 },
  { en: "hospital", phonetic: "/ˈhɒspɪtl/", cn: "医院", level: 7 },
  { en: "cinema", phonetic: "/ˈsɪnəmə/", cn: "电影院", level: 7 },
  { en: "museum", phonetic: "/mjuˈziːəm/", cn: "博物馆", level: 7 },
  { en: "supermarket", phonetic: "/ˈsuːpəmɑːkɪt/", cn: "超市", level: 7 },
  { en: "restaurant", phonetic: "/ˈrestrɒnt/", cn: "餐厅", level: 7 },
  { en: "station", phonetic: "/ˈsteɪʃn/", cn: "车站", level: 7 },
  { en: "hotel", phonetic: "/həʊˈtel/", cn: "酒店", level: 7 },
  { en: "bridge", phonetic: "/brɪdʒ/", cn: "桥", level: 7 },
  { en: "building", phonetic: "/ˈbɪldɪŋ/", cn: "建筑物", level: 7 },
  { en: "street", phonetic: "/striːt/", cn: "街道", level: 7 },
  { en: "weather", phonetic: "/ˈweðə(r)/", cn: "天气", level: 7 },
  { en: "temperature", phonetic: "/ˈtemprətʃə(r)/", cn: "温度", level: 7 },
  { en: "season", phonetic: "/ˈsiːzn/", cn: "季节", level: 7 },
  { en: "January", phonetic: "/ˈdʒænjuəri/", cn: "一月", level: 7 },
  { en: "February", phonetic: "/ˈfebruəri/", cn: "二月", level: 7 },
  { en: "March", phonetic: "/mɑːtʃ/", cn: "三月", level: 7 },
  { en: "April", phonetic: "/ˈeɪprəl/", cn: "四月", level: 7 },
  { en: "May", phonetic: "/meɪ/", cn: "五月", level: 7 },
  { en: "June", phonetic: "/dʒuːn/", cn: "六月", level: 7 },
  { en: "July", phonetic: "/dʒuˈlaɪ/", cn: "七月", level: 7 },
  { en: "August", phonetic: "/ˈɔːɡəst/", cn: "八月", level: 7 },
  { en: "September", phonetic: "/sepˈtembə(r)/", cn: "九月", level: 7 },
  { en: "October", phonetic: "/ɒkˈtəʊbə(r)/", cn: "十月", level: 7 },
  { en: "November", phonetic: "/nəʊˈvembə(r)/", cn: "十一月", level: 7 },
  { en: "December", phonetic: "/dɪˈsembə(r)/", cn: "十二月", level: 7 },
  { en: "breakfast", phonetic: "/ˈbrekfəst/", cn: "早餐", level: 7 },
  { en: "lunch", phonetic: "/lʌntʃ/", cn: "午餐", level: 7 },
  { en: "dinner", phonetic: "/ˈdɪnə(r)/", cn: "晚餐", level: 7 },
  { en: "homework", phonetic: "/ˈhəʊmwɜːk/", cn: "家庭作业", level: 7 },
  { en: "lesson", phonetic: "/ˈlesn/", cn: "课", level: 7 },
  { en: "subject", phonetic: "/ˈsʌbdʒɪkt/", cn: "科目", level: 7 },
  { en: "English", phonetic: "/ˈɪŋɡlɪʃ/", cn: "英语", level: 7 },
  { en: "Chinese", phonetic: "/ˌtʃaɪˈniːz/", cn: "中文；语文", level: 7 },
  { en: "music", phonetic: "/ˈmjuːzɪk/", cn: "音乐", level: 7 },
  { en: "science", phonetic: "/ˈsaɪəns/", cn: "科学", level: 7 },
  { en: "history", phonetic: "/ˈhɪstri/", cn: "历史", level: 7 },
  { en: "exam", phonetic: "/ɪɡˈzæm/", cn: "考试", level: 7 },
  { en: "holiday", phonetic: "/ˈhɒlədeɪ/", cn: "假期；节日", level: 7 },
  { en: "festival", phonetic: "/ˈfestɪvl/", cn: "节日", level: 7 },
  { en: "present", phonetic: "/ˈpreznt/", cn: "礼物", level: 7 },
  { en: "message", phonetic: "/ˈmesɪdʒ/", cn: "信息；消息", level: 7 },
  { en: "email", phonetic: "/ˈiːmeɪl/", cn: "电子邮件", level: 7 },
  { en: "story", phonetic: "/ˈstɔːri/", cn: "故事", level: 7 },
  { en: "newspaper", phonetic: "/ˈnjuːzpeɪpə(r)/", cn: "报纸", level: 7 },
  { en: "picture", phonetic: "/ˈpɪktʃə(r)/", cn: "图片；照片", level: 7 },
  { en: "camera", phonetic: "/ˈkæmərə/", cn: "照相机", level: 7 },
  { en: "beautiful", phonetic: "/ˈbjuːtɪf(ə)l/", cn: "美丽的", level: 7 },
  { en: "interesting", phonetic: "/ˈɪntrəstɪŋ/", cn: "有趣的", level: 7 },
  { en: "boring", phonetic: "/ˈbɔːrɪŋ/", cn: "无聊的", level: 7 },
  { en: "exciting", phonetic: "/ɪkˈsaɪtɪŋ/", cn: "令人兴奋的", level: 7 },
  { en: "difficult", phonetic: "/ˈdɪfɪkəlt/", cn: "困难的", level: 7 },
  { en: "easy", phonetic: "/ˈiːzi/", cn: "容易的", level: 7 },
  { en: "important", phonetic: "/ɪmˈpɔːtnt/", cn: "重要的", level: 7 },
  { en: "different", phonetic: "/ˈdɪfrənt/", cn: "不同的", level: 7 },
  { en: "famous", phonetic: "/ˈfeɪməs/", cn: "著名的", level: 7 },
  { en: "popular", phonetic: "/ˈpɒpjələ(r)/", cn: "流行的；受欢迎的", level: 7 },
  { en: "expensive", phonetic: "/ɪkˈspensɪv/", cn: "昂贵的", level: 7 },
  { en: "cheap", phonetic: "/tʃiːp/", cn: "便宜的", level: 7 },
  { en: "delicious", phonetic: "/dɪˈlɪʃəs/", cn: "美味的", level: 7 },
  { en: "friendly", phonetic: "/ˈfrendli/", cn: "友好的", level: 7 },
  { en: "helpful", phonetic: "/ˈhelpf(ə)l/", cn: "有帮助的", level: 7 },
  { en: "wonderful", phonetic: "/ˈwʌndəf(ə)l/", cn: "精彩的", level: 7 },
  { en: "country", phonetic: "/ˈkʌntri/", cn: "国家", level: 7 },
  { en: "city", phonetic: "/ˈsɪti/", cn: "城市", level: 7 },
  { en: "town", phonetic: "/taʊn/", cn: "城镇", level: 7 },
  { en: "village", phonetic: "/ˈvɪlɪdʒ/", cn: "村庄", level: 7 },
  { en: "river", phonetic: "/ˈrɪvə(r)/", cn: "河流", level: 7 },
  { en: "mountain", phonetic: "/ˈmaʊntən/", cn: "山", level: 7 },
  { en: "sea", phonetic: "/siː/", cn: "大海", level: 7 },
  { en: "island", phonetic: "/ˈaɪlənd/", cn: "岛屿", level: 7 },
  { en: "forest", phonetic: "/ˈfɒrɪst/", cn: "森林", level: 7 },
  { en: "world", phonetic: "/wɜːld/", cn: "世界", level: 7 },
  { en: "map", phonetic: "/mæp/", cn: "地图", level: 7 },
  { en: "ticket", phonetic: "/ˈtɪkɪt/", cn: "票", level: 7 },
  { en: "hobby", phonetic: "/ˈhɒbi/", cn: "爱好", level: 7 },
  { en: "sport", phonetic: "/spɔːt/", cn: "运动", level: 7 },
  { en: "football", phonetic: "/ˈfʊtbɔːl/", cn: "足球", level: 7 },
  { en: "basketball", phonetic: "/ˈbɑːskɪtbɔːl/", cn: "篮球", level: 7 },
  { en: "table tennis", phonetic: "/ˈteɪbl ˌtenɪs/", cn: "乒乓球", level: 7 },
  { en: "swimming", phonetic: "/ˈswɪmɪŋ/", cn: "游泳", level: 7 },
  { en: "running", phonetic: "/ˈrʌnɪŋ/", cn: "跑步", level: 7 },
  { en: "travel", phonetic: "/ˈtrævl/", cn: "旅行", level: 7 },
  { en: "enjoy", phonetic: "/ɪnˈdʒɔɪ/", cn: "享受；喜欢", level: 7 },
  { en: "remember", phonetic: "/rɪˈmembə(r)/", cn: "记住", level: 7 },
  { en: "forget", phonetic: "/fəˈɡet/", cn: "忘记", level: 7 },
  { en: "decide", phonetic: "/dɪˈsaɪd/", cn: "决定", level: 7 },
  { en: "choose", phonetic: "/tʃuːz/", cn: "选择", level: 7 },
  { en: "study", phonetic: "/ˈstʌdi/", cn: "学习", level: 7 },
  { en: "learn", phonetic: "/lɜːn/", cn: "学习", level: 7 },
  { en: "teach", phonetic: "/tiːtʃ/", cn: "教", level: 7 },
  { en: "write", phonetic: "/raɪt/", cn: "写", level: 7 },
  { en: "read", phonetic: "/riːd/", cn: "读", level: 7 },
  { en: "speak", phonetic: "/spiːk/", cn: "说", level: 7 },
  { en: "listen", phonetic: "/ˈlɪsn/", cn: "听", level: 7 },
  { en: "watch", phonetic: "/wɒtʃ/", cn: "观看", level: 7 },
  { en: "play", phonetic: "/pleɪ/", cn: "玩；演奏", level: 7 },
  { en: "sing", phonetic: "/sɪŋ/", cn: "唱歌", level: 7 },
  { en: "dance", phonetic: "/dɑːns/", cn: "跳舞", level: 7 },
  { en: "swim", phonetic: "/swɪm/", cn: "游泳", level: 7 },
  { en: "run", phonetic: "/rʌn/", cn: "跑", level: 7 },
  { en: "walk", phonetic: "/wɔːk/", cn: "走；散步", level: 7 },
  { en: "ride", phonetic: "/raɪd/", cn: "骑", level: 7 },
  { en: "drive", phonetic: "/draɪv/", cn: "驾驶", level: 7 },
  { en: "cook", phonetic: "/kʊk/", cn: "烹饪", level: 7 },
  { en: "clean", phonetic: "/kliːn/", cn: "打扫；干净的", level: 7 },
  { en: "wash", phonetic: "/wɒʃ/", cn: "洗", level: 7 },
  { en: "finish", phonetic: "/ˈfɪnɪʃ/", cn: "完成", level: 7 },
  { en: "begin", phonetic: "/bɪˈɡɪn/", cn: "开始", level: 7 },
  { en: "believe", phonetic: "/bɪˈliːv/", cn: "相信", level: 7 },
  { en: "practise", phonetic: "/ˈpræktɪs/", cn: "练习", level: 7 },
  { en: "prepare", phonetic: "/prɪˈpeə(r)/", cn: "准备", level: 7 },
  { en: "protect", phonetic: "/prəˈtekt/", cn: "保护", level: 7 },
  { en: "surprise", phonetic: "/səˈpraɪz/", cn: "惊喜；使惊讶", level: 7 },
  { en: "welcome", phonetic: "/ˈwelkəm/", cn: "欢迎", level: 7 },
  { en: "together", phonetic: "/təˈɡeðə(r)/", cn: "一起", level: 7 },
  { en: "usually", phonetic: "/ˈjuːʒuəli/", cn: "通常", level: 7 },
  { en: "always", phonetic: "/ˈɔːlweɪz/", cn: "总是", level: 7 },
  { en: "sometimes", phonetic: "/ˈsʌmtaɪmz/", cn: "有时", level: 7 },
  { en: "never", phonetic: "/ˈnevə(r)/", cn: "从不", level: 7 },
  { en: "quickly", phonetic: "/ˈkwɪkli/", cn: "快速地", level: 7 },
  { en: "carefully", phonetic: "/ˈkeəfəli/", cn: "小心地；仔细地", level: 7 },
  { en: "suddenly", phonetic: "/ˈsʌdənli/", cn: "突然地", level: 7 },
  { en: "finally", phonetic: "/ˈfaɪnəli/", cn: "最后；终于", level: 7 }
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
  history: [],
  mode: 'choice',    // 'choice' | 'speak'
  speakScore: 0,
  speakAttempts: 0,
  filterLevel: 'all' // 'all' | '6' | '7'
};

// ==================== DOM 引用 ====================
const $ = (id) => document.getElementById(id);
const dom = {
  startScreen: $('startScreen'),
  gameScreen: $('gameScreen'),
  nickname: $('nickname'),
  btnStart: $('btnStart'),
  playerNameDisplay: $('playerNameDisplay'),
  btnHistory: $('btnHistory'),
  btnReset: $('btnReset'),
  treeCanvas: $('treeCanvas'),
  growthBar: $('growthBar'),
  growthLabel: $('growthLabel'),
  scoreDisplay: $('scoreDisplay'),
  streakDisplay: $('streakDisplay'),
  accuracyDisplay: $('accuracyDisplay'),

  // 模式切换
  choiceSection: $('choiceSection'),
  speakSection: $('speakSection'),
  questionType: $('questionType'),
  questionWord: $('questionWord'),
  questionPhonetic: $('questionPhonetic'),
  btnSpeak: $('btnSpeak'),
  optionsGrid: $('optionsGrid'),
  feedbackArea: $('feedbackArea'),

  // 跟读模式
  speakWord: $('speakWord'),
  speakPhonetic: $('speakPhonetic'),
  speakChinese: $('speakChinese'),
  btnMic: $('btnMic'),
  speakStatus: $('speakStatus'),
  speakResult: $('speakResult'),
  speakScoreDisp: $('speakScoreDisp'),
  speakStars: $('speakStars'),
  btnNextSpeak: $('btnNextSpeak'),
  btnListen: $('btnListen'),

  // 难度筛选
  filterBtns: document.querySelectorAll('.filter-btn'),

  // 弹窗
  historyModal: $('historyModal'),
  historyList: $('historyList'),
  histTotalQuestions: $('histTotalQuestions'),
  histTotalCorrect: $('histTotalCorrect'),
  histBestStreak: $('histBestStreak'),
  histTreeLevel: $('histTreeLevel'),
  milestoneModal: $('milestoneModal'),
  milestoneIcon: $('milestoneIcon'),
  milestoneTitle: $('milestoneTitle'),
  milestoneMsg: $('milestoneMsg'),
  particleCanvas: $('particleCanvas')
};

// ==================== 粒子特效 ====================
const pCtx = dom.particleCanvas.getContext('2d');
let particles = [];
let animFrameId = null;

function resizePCanvas() {
  dom.particleCanvas.width = window.innerWidth;
  dom.particleCanvas.height = window.innerHeight;
}
function spawnParticles(x, y, count, color, emoji) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x, y, vx: (Math.random() - 0.5) * 6, vy: -Math.random() * 6 - 3,
      life: 1, decay: 0.015 + Math.random() * 0.025, size: 8 + Math.random() * 10, color, emoji
    });
  }
  if (!animFrameId) animateParticles();
}
function animateParticles() {
  pCtx.clearRect(0, 0, dom.particleCanvas.width, dom.particleCanvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.1; p.life -= p.decay;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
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
  animFrameId = particles.length > 0 ? requestAnimationFrame(animateParticles) : null;
}
function spawnEffect(el, emoji, count) {
  const r = el.getBoundingClientRect();
  spawnParticles(r.left + r.width / 2, r.top + r.height / 2, count, null, emoji);
}

// ==================== 音效 ====================
let audioCtx = null;
function getAC() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('无法创建 AudioContext:', e);
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(e => console.warn('AudioContext resume 失败:', e));
  }
  return audioCtx;
}
function beep(freq, dur, type = 'sine') {
  try {
    const ctx = getAC();
    if (!ctx || ctx.state === 'closed') return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.08, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(ctx.currentTime); o.stop(ctx.currentTime + dur);
  } catch (e) { /* ignore */ }
}
function soundCorrect() { beep(523, 0.12); setTimeout(() => beep(659, 0.12), 100); setTimeout(() => beep(784, 0.18), 200); }
function soundWrong() { beep(180, 0.3, 'square'); }
function soundLevelUp() { beep(523, 0.1); setTimeout(() => beep(659, 0.1), 80); setTimeout(() => beep(784, 0.1), 160); setTimeout(() => beep(1047, 0.3), 240); }
function soundClick() { beep(800, 0.04); }

// ==================== TTS 语音朗读 ====================
let cachedVoices = [];
let voiceReady = false;

function loadVoices() {
  if ('speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
    if (cachedVoices.length > 0) voiceReady = true;
  }
}

function speakWord(word) {
  if (!('speechSynthesis' in window)) {
    console.warn('浏览器不支持 speechSynthesis');
    return;
  }
  // 确保语音包已加载
  if (!voiceReady) {
    cachedVoices = window.speechSynthesis.getVoices();
    if (cachedVoices.length > 0) voiceReady = true;
  }

  window.speechSynthesis.cancel();
  // 稍微等待 cancel 生效
  const doSpeak = () => {
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-US';
    u.rate = 0.75;
    u.pitch = 1;
    u.volume = 1;

    // 优先美式英语，其次英语，最后默认
    const ev = cachedVoices.find(v => v.lang === 'en-US' && v.localService)
           || cachedVoices.find(v => v.lang.startsWith('en-US'))
           || cachedVoices.find(v => v.lang.startsWith('en'))
           || cachedVoices[0];
    if (ev) u.voice = ev;

    // 错误回调
    u.onerror = (e) => {
      console.warn('TTS 播放错误:', e.error);
      // 如果语音包未就绪，重试一次
      if (!voiceReady) {
        loadVoices();
        voiceReady = true;
      }
    };

    window.speechSynthesis.speak(u);
  };

  // 小延迟确保 cancel 完成
  setTimeout(doSpeak, 50);
}

// ==================== 语音识别（跟读） ====================
let recognition = null;
let isRecognizing = false;

function initSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return false;
  recognition = new SR();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;
  recognition.continuous = false;

  recognition.onstart = () => {
    isRecognizing = true;
    dom.speakStatus.textContent = '🎤 正在听...请朗读单词';
    dom.speakStatus.className = 'speak-status listening';
    dom.btnMic.classList.add('listening');
  };

  recognition.onresult = (event) => {
    const results = [];
    for (let i = 0; i < event.results[0].length; i++) {
      results.push({
        text: event.results[0][i].transcript.toLowerCase().trim(),
        confidence: event.results[0][i].confidence
      });
    }
    processSpeechResult(results);
  };

  recognition.onerror = (event) => {
    isRecognizing = false;
    dom.btnMic.classList.remove('listening');
    if (event.error === 'no-speech') {
      dom.speakStatus.textContent = '😅 没有听到声音，请再试一次~';
    } else if (event.error === 'not-allowed') {
      dom.speakStatus.textContent = '🔒 请允许使用麦克风权限哦~';
    } else {
      dom.speakStatus.textContent = '❌ 识别失败，请重试';
    }
    dom.speakStatus.className = 'speak-status error';
  };

  recognition.onend = () => {
    isRecognizing = false;
    dom.btnMic.classList.remove('listening');
    if (dom.speakStatus.textContent === '🎤 正在听...请朗读单词') {
      dom.speakStatus.textContent = '🔄 准备好了，再试一次吧';
      dom.speakStatus.className = 'speak-status';
    }
  };

  return true;
}

function startRecognition() {
  if (!recognition) {
    dom.speakStatus.textContent = '⚠️ 你的浏览器不支持语音识别，试试Chrome浏览器吧~';
    dom.speakStatus.className = 'speak-status error';
    return;
  }
  if (isRecognizing) {
    recognition.stop();
    return;
  }
  try {
    recognition.start();
  } catch (e) {
    dom.speakStatus.textContent = '🔄 请稍后再试...';
    dom.speakStatus.className = 'speak-status';
  }
}

function levenshteinDistance(a, b) {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      matrix[i][j] = b.charAt(i - 1) === a.charAt(j - 1)
        ? matrix[i - 1][j - 1]
        : Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
    }
  }
  return matrix[b.length][a.length];
}

function processSpeechResult(results) {
  const target = gameState.currentWord.en.toLowerCase();
  let bestResult = results[0];
  let bestScore = 0;

  for (const r of results) {
    const spoken = r.text;
    // 精确匹配
    if (spoken === target) { bestResult = r; bestScore = 100; break; }
    // 包含目标词
    if (spoken.includes(target) || target.includes(spoken)) {
      const s = Math.min(90, Math.round(r.confidence * 95));
      if (s > bestScore) { bestScore = s; bestResult = r; }
      continue;
    }
    // 编辑距离
    const dist = levenshteinDistance(spoken, target);
    const maxLen = Math.max(spoken.length, target.length);
    const similarity = Math.round((1 - dist / maxLen) * 100);
    const s = Math.round(similarity * 0.7 + r.confidence * 30);
    if (s > bestScore) { bestScore = s; bestResult = r; }
  }

  showSpeakResult(bestResult.text, bestScore);
}

function showSpeakResult(spokenText, score) {
  const target = gameState.currentWord.en.toLowerCase();
  dom.speakResult.textContent = `你说的: "${spokenText}"`;

  let stars, msg, cls;
  if (score >= 95) {
    stars = '⭐⭐⭐'; msg = '发音太完美了！跟母语者一样棒 ✨'; cls = 'excellent';
    addTreeGrowth(true);
  } else if (score >= 70) {
    stars = '⭐⭐'; msg = '很不错！再练习一下就更好了 👍'; cls = 'good';
    addTreeGrowth(true);
  } else if (score >= 40) {
    stars = '⭐'; msg = '还可以哦，听听示范再试试 💪'; cls = 'fair';
  } else {
    stars = '💪'; msg = '别灰心，点🔊听一听，再读一次吧~'; cls = 'poor';
  }

  dom.speakStars.textContent = stars;
  dom.speakStars.className = 'speak-stars ' + cls;
  dom.speakScoreDisp.textContent = score + '分';
  dom.speakScoreDisp.className = 'speak-score-disp ' + cls;
  dom.speakStatus.textContent = msg;
  dom.speakStatus.className = 'speak-status ' + cls;

  if (score >= 40) {
    gameState.score += Math.round(score / 10);
    gameState.totalQuestions++;
    if (score >= 70) gameState.totalCorrect++;
    if (score >= 95) { gameState.streak++; if (gameState.streak > gameState.bestStreak) gameState.bestStreak = gameState.streak; }
    else gameState.streak = 0;
    updateStats();
    saveGame();
  }

  if (score >= 70) {
    soundCorrect();
    spawnEffect(dom.speakSection, '🎤', 8);
  }

  dom.btnNextSpeak.style.display = 'inline-block';
  dom.btnMic.style.display = 'none';
}

function addTreeGrowth(isGood) {
  if (isGood && gameState.treeLevel < MAX_LEVEL) {
    gameState.treeLevel++;
    animateTreeTo(gameState.treeLevel);
    updateGrowthBar();
    checkMilestones();
    spawnTreeGrowEffect();
  } else if (!isGood && gameState.treeLevel > 0) {
    gameState.treeLevel--;
    animateTreeTo(gameState.treeLevel);
    updateGrowthBar();
  }
}

// ==================== 跟读模式 ====================
let speakWordsUsed = [];

function generateSpeakQuestion() {
  const available = getFilteredWords().filter(w => !speakWordsUsed.find(u => u.en === w.en));
  if (available.length === 0) speakWordsUsed = [];
  const pool = available.length > 0 ? available : getFilteredWords();
  const word = pool[Math.floor(Math.random() * pool.length)];
  gameState.currentWord = word;
  speakWordsUsed.push(word);

  dom.speakWord.textContent = word.en;
  dom.speakPhonetic.textContent = word.phonetic;
  dom.speakChinese.textContent = word.cn;
  dom.speakResult.textContent = '';
  dom.speakScoreDisp.textContent = '';
  dom.speakStars.textContent = '';
  dom.speakStars.className = 'speak-stars';
  dom.speakStatus.textContent = '点击麦克风开始朗读吧 🎤';
  dom.speakStatus.className = 'speak-status';
  dom.btnMic.style.display = 'inline-flex';
  dom.btnNextSpeak.style.display = 'none';
}

// ==================== 小树绘制（全新画风） ====================
let targetTreeLevel = 0, displayTreeLevel = 0, treeAnimator = null;

function drawTree(level) {
  const canvas = dom.treeCanvas;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // === 天空渐变 ===
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#c3e4ff');
  skyGrad.addColorStop(0.35, '#d8f0ff');
  skyGrad.addColorStop(0.7, '#e8f8e0');
  skyGrad.addColorStop(1, '#d4ecc8');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // === 太阳 ===
  const sunX = 255, sunY = 42;
  ctx.fillStyle = '#fff9e6';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3cd';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 17, 0, Math.PI * 2);
  ctx.fill();

  // 阳光射线
  ctx.strokeStyle = 'rgba(253,230,138,0.4)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(a) * 20, sunY + Math.sin(a) * 20);
    ctx.lineTo(sunX + Math.cos(a) * 32, sunY + Math.sin(a) * 32);
    ctx.stroke();
  }

  // === 云朵 ===
  drawCloud(ctx, 45, 32, 1.0);
  drawCloud(ctx, 185, 55, 0.7);
  drawCloud(ctx, 120, 18, 0.5);

  // === 地面 ===
  const groundY = h - 30;
  // 远山
  ctx.fillStyle = '#b8dca6';
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.quadraticCurveTo(w * 0.25, groundY - 18, w * 0.5, groundY - 4);
  ctx.quadraticCurveTo(w * 0.75, groundY - 22, w, groundY - 8);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.fill();

  // 前方草地
  const grassGrad = ctx.createLinearGradient(0, groundY, 0, h);
  grassGrad.addColorStop(0, '#b5d99c');
  grassGrad.addColorStop(0.3, '#8fc97a');
  grassGrad.addColorStop(1, '#6daa5e');
  ctx.fillStyle = grassGrad;
  ctx.beginPath();
  ctx.moveTo(0, groundY + 5);
  ctx.quadraticCurveTo(w * 0.3, groundY - 6, w * 0.5, groundY);
  ctx.quadraticCurveTo(w * 0.7, groundY + 8, w, groundY + 2);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.fill();

  // === 树 ===
  const cx = w / 2;
  const ratio = level / MAX_LEVEL;

  if (level === 0) {
    // 小种子
    ctx.fillStyle = '#8B6914';
    ctx.beginPath();
    ctx.ellipse(cx, groundY - 5, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b8752f';
    ctx.beginPath();
    ctx.ellipse(cx, groundY - 5, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.arc(cx, groundY - 11, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#86efac';
    ctx.beginPath();
    ctx.arc(cx, groundY - 11, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // 树干
    const trunkBW = 7 + ratio * 16;
    const trunkTW = 4 + ratio * 9;
    const trunkH = 35 + ratio * 135;

    // 树干阴影
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.beginPath();
    ctx.moveTo(cx + 4 - trunkBW / 2, groundY);
    ctx.lineTo(cx + 4 - trunkTW / 2, groundY - trunkH);
    ctx.lineTo(cx + 4 + trunkTW / 2, groundY - trunkH);
    ctx.lineTo(cx + 4 + trunkBW / 2, groundY);
    ctx.closePath();
    ctx.fill();

    // 树干主体
    const trunkGrad = ctx.createLinearGradient(cx - trunkBW / 2, 0, cx + trunkBW / 2, 0);
    trunkGrad.addColorStop(0, '#7a4a2a');
    trunkGrad.addColorStop(0.3, '#a0623a');
    trunkGrad.addColorStop(0.5, '#b8752f');
    trunkGrad.addColorStop(0.7, '#a0623a');
    trunkGrad.addColorStop(1, '#6b3a1f');
    ctx.fillStyle = trunkGrad;
    ctx.beginPath();
    ctx.moveTo(cx - trunkBW / 2, groundY);
    ctx.lineTo(cx - trunkTW / 2, groundY - trunkH);
    ctx.lineTo(cx + trunkTW / 2, groundY - trunkH);
    ctx.lineTo(cx + trunkBW / 2, groundY);
    ctx.closePath();
    ctx.fill();

    // 树干纹理
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    for (let t = 0; t < 3; t++) {
      const ty = groundY - trunkH * 0.3 - t * trunkH * 0.25;
      ctx.beginPath();
      ctx.moveTo(cx - trunkTW / 2 + 2, ty);
      ctx.quadraticCurveTo(cx, ty + 3, cx + trunkTW / 2 - 2, ty);
      ctx.stroke();
    }

    // 树冠
    const canopyCY = groundY - trunkH - 6 - ratio * 12;
    const baseR = 16 + ratio * 42;

    // 背后的树叶层
    const backs = [
      { dx: -baseR * 0.45, dy: -baseR * 0.2, r: baseR * 0.65 },
      { dx: baseR * 0.4, dy: -baseR * 0.15, r: baseR * 0.6 },
      { dx: -baseR * 0.2, dy: -baseR * 0.55, r: baseR * 0.5 },
      { dx: baseR * 0.1, dy: -baseR * 0.5, r: baseR * 0.48 }
    ];
    backs.forEach(b => {
      drawLeafBall(ctx, cx + b.dx, canopyCY + b.dy, b.r, '#2d7d3f');
    });

    // 主树叶层
    const fronts = [
      { dx: -baseR * 0.35, dy: baseR * 0.05, r: baseR * 0.62 },
      { dx: baseR * 0.3, dy: baseR * 0.08, r: baseR * 0.58 },
      { dx: 0, dy: -baseR * 0.3, r: baseR * 0.7 },
      { dx: -baseR * 0.5, dy: -baseR * 0.15, r: baseR * 0.45 },
      { dx: baseR * 0.45, dy: -baseR * 0.1, r: baseR * 0.42 }
    ];
    const frontGreens = ['#3d9142', '#4a9e41', '#3a8538', '#429a3e', '#358a37'];
    fronts.forEach((b, i) => {
      drawLeafBall(ctx, cx + b.dx, canopyCY + b.dy, b.r, frontGreens[i]);
    });

    // 中心大团
    drawLeafBall(ctx, cx + 2, canopyCY - baseR * 0.05, baseR * 0.72, '#329636');

    // 高光
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath();
    ctx.arc(cx - baseR * 0.18, canopyCY - baseR * 0.25, baseR * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.arc(cx + baseR * 0.1, canopyCY - baseR * 0.15, baseR * 0.2, 0, Math.PI * 2);
    ctx.fill();

    // 花朵 (level 7+)
    if (level >= 7) {
      const flowerCount = (level - 6) * 4;
      for (let i = 0; i < flowerCount; i++) {
        const a = (i / flowerCount) * Math.PI * 2 + 0.3;
        const d = baseR * (0.4 + 0.4 * Math.random());
        const fx = cx + Math.cos(a) * d;
        const fy = canopyCY + Math.sin(a) * d * 0.5 - 8;
        drawFlower(ctx, fx, fy, 4 + Math.random() * 2);
      }
    }

    // 小果子 (level 10)
    if (level >= 10) {
      const fruitPositions = [
        { dx: -baseR * 0.5, dy: baseR * 0.1 },
        { dx: baseR * 0.4, dy: -baseR * 0.2 },
        { dx: -baseR * 0.1, dy: -baseR * 0.4 },
        { dx: baseR * 0.2, dy: baseR * 0.3 },
        { dx: -baseR * 0.3, dy: -baseR * 0.3 },
      ];
      fruitPositions.forEach(f => {
        const fx = cx + f.dx, fy = canopyCY + f.dy;
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fca5a5';
        ctx.beginPath();
        ctx.arc(fx - 1, fy - 1.5, 1.5, 0, Math.PI * 2);
        ctx.fill();
        // 小梗
        ctx.strokeStyle = '#6b3a1f';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(fx, fy - 4);
        ctx.lineTo(fx - 1, fy - 7);
        ctx.stroke();
        // 叶子
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(fx + 2, fy - 7, 4, 2, 0.4, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 蝴蝶 (level 5+)
    if (level >= 5) {
      const bfX = cx + 95 + ratio * 8;
      const bfY = canopyCY - 30 + Math.sin(Date.now() / 1500) * 6;
      drawButterfly(ctx, bfX, bfY, 0.7 + ratio * 0.1);
    }
  }

  // === 地面装饰 ===
  drawGroundFlowers(ctx, w, groundY, level);
}

function drawCloud(ctx, x, y, scale) {
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath();
  ctx.arc(x, y, 14 * scale, 0, Math.PI * 2);
  ctx.arc(x + 18 * scale, y - 4 * scale, 12 * scale, 0, Math.PI * 2);
  ctx.arc(x + 36 * scale, y, 15 * scale, 0, Math.PI * 2);
  ctx.arc(x + 14 * scale, y - 10 * scale, 13 * scale, 0, Math.PI * 2);
  ctx.fill();
}

function drawLeafBall(ctx, x, y, r, color) {
  // 主体
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  // 光照面
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.7, 0, Math.PI * 2);
  ctx.fill();
  // 叶片纹理小点
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (let i = 0; i < 4; i++) {
    const lx = x + (Math.random() - 0.5) * r;
    const ly = y + (Math.random() - 0.5) * r;
    ctx.beginPath();
    ctx.arc(lx, ly, r * 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFlower(ctx, x, y, size) {
  const petals = ['#fcd7e8', '#fde2ef', '#fef3c7', '#fcedc5', '#f9a8d4'];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.fillStyle = petals[i];
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * size, y + Math.sin(a) * size, size * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(x, y, size * 0.45, 0, Math.PI * 2);
  ctx.fill();
}

function drawButterfly(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  // 左翅
  ctx.fillStyle = '#f9a8d4';
  ctx.beginPath();
  ctx.ellipse(-6 * scale, -2 * scale, 7 * scale, 5 * scale, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f472b6';
  ctx.beginPath();
  ctx.ellipse(-5 * scale, 2 * scale, 5 * scale, 3.5 * scale, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // 右翅
  ctx.fillStyle = '#f9a8d4';
  ctx.beginPath();
  ctx.ellipse(6 * scale, -2 * scale, 7 * scale, 5 * scale, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f472b6';
  ctx.beginPath();
  ctx.ellipse(5 * scale, 2 * scale, 5 * scale, 3.5 * scale, -0.2, 0, Math.PI * 2);
  ctx.fill();
  // 身体
  ctx.fillStyle = '#6b3a1f';
  ctx.beginPath();
  ctx.ellipse(0, 0, 1.5 * scale, 5 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGroundFlowers(ctx, w, groundY, level) {
  const flowerSpots = [
    { x: 35, y: groundY - 2, petals: '#fde68a', size: 5 },
    { x: 265, y: groundY - 4, petals: '#f9a8d4', size: 5 },
    { x: 145, y: groundY + 2, petals: '#c4b5fd', size: 4 },
    { x: 220, y: groundY + 1, petals: '#fdba74', size: 4.5 },
    { x: 75, y: groundY + 3, petals: '#fca5a5', size: 3.5 }
  ];

  flowerSpots.forEach(f => {
    // 茎
    ctx.strokeStyle = '#6daa5e';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    ctx.lineTo(f.x - 1, f.y - 12);
    ctx.stroke();
    // 花瓣
    ctx.fillStyle = f.petals;
    ctx.beginPath();
    ctx.arc(f.x, f.y - 13, f.size, 0, Math.PI * 2);
    ctx.fill();
    // 花心
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(f.x, f.y - 13, f.size * 0.4, 0, Math.PI * 2);
    ctx.fill();
  });

  // 小草簇
  ctx.fillStyle = '#8fc97a';
  for (let i = 0; i < 12; i++) {
    const gx = 15 + i * 26;
    const gh = 5 + (i % 3) * 3;
    ctx.beginPath();
    ctx.moveTo(gx, groundY + 4);
    ctx.quadraticCurveTo(gx + 3, groundY - gh, gx + 7, groundY + 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(gx + 2, groundY + 4);
    ctx.quadraticCurveTo(gx - 1, groundY - gh + 2, gx - 3, groundY + 4);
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
  const labels = ['Lv.0 小种子', 'Lv.1 小嫩芽', 'Lv.2 小树苗', 'Lv.3 茁壮成长', 'Lv.4 抽新枝', 'Lv.5 初长成', 'Lv.6 枝繁叶茂', 'Lv.7 花苞初现', 'Lv.8 繁花点点', 'Lv.9 硕果累累', 'Lv.10 参天大树🎉'];
  dom.growthLabel.textContent = labels[gameState.treeLevel] || `Lv.${gameState.treeLevel}`;
}

// ==================== 里程碑弹窗 ====================
function checkMilestones() {
  if (gameState.treeLevel === 3) showMilestone('🌿', '小树苗破土而出！', '继续浇水，让它快快长大~');
  if (gameState.treeLevel === 5) showMilestone('🌳', '小树初长成！', '已经过半啦，真了不起！');
  if (gameState.treeLevel === 8) showMilestone('🌸', '花苞绽放！', '你的小树开花啦，好漂亮~');
  if (gameState.treeLevel === 10) showMilestone('🎉', '参天大树！', '你就是单词小达人！果树都结果子啦~');
}

function showMilestone(icon, title, msg) {
  dom.milestoneIcon.textContent = icon;
  dom.milestoneTitle.textContent = title;
  dom.milestoneMsg.textContent = msg;
  dom.milestoneModal.style.display = 'flex';
  soundLevelUp();
  spawnTreeGrowEffect();
  setTimeout(() => { dom.milestoneModal.style.display = 'none'; }, 2800);
}

function spawnTreeGrowEffect() {
  const r = dom.treeCanvas.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  spawnParticles(cx, cy, 6, null, '⭐');
  spawnParticles(cx, cy + 20, 5, null, '🌸');
}

// ==================== 选择题模式 ====================
let questionMode = 'en2cn';

function getFilteredWords() {
  if (gameState.filterLevel === 'all') return WORD_BANK;
  return WORD_BANK.filter(w => w.level === parseInt(gameState.filterLevel));
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateChoiceQuestion() {
  const pool = getFilteredWords();
  if (gameState.usedWords.length >= pool.length) gameState.usedWords = [];

  const available = pool.filter(w => !gameState.usedWords.find(u => u.en === w.en));
  const word = available[Math.floor(Math.random() * available.length)];
  if (!word) { gameState.usedWords = []; return generateChoiceQuestion(); }

  gameState.currentWord = word;
  gameState.usedWords.push(word);
  questionMode = Math.random() > 0.5 ? 'en2cn' : 'cn2en';

  const otherWords = pool.filter(w => w.en !== word.en);
  const distractors = shuffleArray(otherWords).slice(0, 3);
  gameState.options = shuffleArray([word, ...distractors]);

  if (questionMode === 'en2cn') {
    dom.questionType.textContent = '选出正确的中文意思 ✏️';
    dom.questionWord.textContent = word.en;
    dom.questionPhonetic.textContent = word.phonetic;
    dom.questionWord.style.fontSize = '30px';
  } else {
    dom.questionType.textContent = '选出正确的英文单词 ✏️';
    dom.questionWord.textContent = word.cn;
    dom.questionPhonetic.textContent = '';
    dom.questionWord.style.fontSize = '28px';
  }

  const btns = dom.optionsGrid.querySelectorAll('.btn-option');
  btns.forEach((btn, i) => {
    btn.className = 'btn-option';
    btn.textContent = questionMode === 'en2cn' ? gameState.options[i].cn : gameState.options[i].en;
  });

  dom.feedbackArea.textContent = '';
  dom.feedbackArea.className = 'feedback-area';
  gameState.isAnswering = true;
}

function checkAnswer(idx) {
  if (!gameState.isAnswering) return;
  gameState.isAnswering = false;

  const btns = dom.optionsGrid.querySelectorAll('.btn-option');
  const isCorrect = gameState.options[idx].en === gameState.currentWord.en;
  gameState.totalQuestions++;

  btns.forEach((btn, i) => {
    btn.classList.add('disabled');
    if (gameState.options[i].en === gameState.currentWord.en) btn.classList.add('correct');
    if (i === idx && !isCorrect) btn.classList.add('wrong');
  });

  if (isCorrect) {
    gameState.score += 10;
    gameState.totalCorrect++;
    gameState.streak++;
    if (gameState.streak > gameState.bestStreak) gameState.bestStreak = gameState.streak;
    if (gameState.treeLevel < MAX_LEVEL) {
      gameState.treeLevel++;
      animateTreeTo(gameState.treeLevel);
      updateGrowthBar();
      checkMilestones();
    }
    spawnEffect(btns[idx], '🌿', 10);
    soundCorrect();
    if (gameState.streak >= 5 && gameState.streak % 5 === 0) {
      gameState.score += 5;
      dom.feedbackArea.textContent = `🔥 ${gameState.streak}连对！奖励+5分！`;
    } else {
      const msgs = ['答对啦！+10分 ✨', '真棒！👏', '太厉害了！🌟', '又对了！🎯', '继续保持！💪'];
      dom.feedbackArea.textContent = msgs[Math.floor(Math.random() * msgs.length)];
    }
    dom.feedbackArea.className = 'feedback-area correct-fb';
  } else {
    gameState.streak = 0;
    if (gameState.treeLevel > 0) { gameState.treeLevel--; animateTreeTo(gameState.treeLevel); updateGrowthBar(); }
    spawnEffect(btns[idx], '💧', 6);
    soundWrong();
    dom.feedbackArea.textContent = `答错啦~ 正确答案是：${gameState.currentWord.cn}`;
    dom.feedbackArea.className = 'feedback-area wrong-fb';
  }

  updateStats();
  saveGame();
  setTimeout(() => { if (gameState.mode === 'choice') generateChoiceQuestion(); }, 1800);
}

function updateStats() {
  const acc = gameState.totalQuestions ? Math.round((gameState.totalCorrect / gameState.totalQuestions) * 100) : 0;
  dom.scoreDisplay.textContent = gameState.score;
  dom.streakDisplay.textContent = gameState.streak;
  dom.accuracyDisplay.textContent = acc + '%';
  dom.scoreDisplay.classList.remove('pulse');
  void dom.scoreDisplay.offsetWidth;
  dom.scoreDisplay.classList.add('pulse');
}

// ==================== 存储 ====================
const SK = 'treeword_v2_data';
function saveGame() {
  const d = {
    playerName: gameState.playerName, score: gameState.score, bestStreak: gameState.bestStreak,
    totalQuestions: gameState.totalQuestions, totalCorrect: gameState.totalCorrect, treeLevel: gameState.treeLevel,
    mode: gameState.mode, filterLevel: gameState.filterLevel, history: gameState.history
  };
  localStorage.setItem(SK, JSON.stringify(d));
}
function loadGame() {
  const r = localStorage.getItem(SK);
  if (!r) return false;
  try {
    const d = JSON.parse(r);
    Object.assign(gameState, {
      playerName: d.playerName || '', score: d.score || 0, bestStreak: d.bestStreak || 0,
      totalQuestions: d.totalQuestions || 0, totalCorrect: d.totalCorrect || 0, treeLevel: d.treeLevel || 0,
      mode: d.mode || 'choice', filterLevel: d.filterLevel || 'all', history: d.history || []
    });
    return true;
  } catch (e) { return false; }
}
function clearGameData() {
  gameState.score = 0; gameState.bestStreak = 0; gameState.totalQuestions = 0;
  gameState.totalCorrect = 0; gameState.treeLevel = 0; gameState.streak = 0;
  gameState.usedWords = []; speakWordsUsed = [];
  updateGrowthBar(); updateStats();
  animateTreeTo(0);
  if (gameState.mode === 'choice') generateChoiceQuestion();
  else generateSpeakQuestion();
  localStorage.removeItem(SK);
}
function addHistoryRecord() {
  const n = new Date();
  const ds = `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')} ${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}`;
  gameState.history.unshift({
    date: ds, score: gameState.score,
    accuracy: gameState.totalQuestions ? Math.round((gameState.totalCorrect / gameState.totalQuestions) * 100) : 0,
    treeLevel: gameState.treeLevel, totalQuestions: gameState.totalQuestions, totalCorrect: gameState.totalCorrect
  });
  if (gameState.history.length > 50) gameState.history = gameState.history.slice(0, 50);
}

// ==================== 历史弹窗 ====================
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
      div.innerHTML = `<div><span class="history-date">${h.date}</span><span style="margin-left:8px;color:#666;">答${h.totalQuestions}题 对${h.totalCorrect}</span></div><span class="history-score">${h.score}分 | Lv.${h.treeLevel} | ${h.accuracy}%</span>`;
      dom.historyList.appendChild(div);
    });
  }
  dom.historyModal.style.display = 'flex';
}
function hideHistory() { dom.historyModal.style.display = 'none'; }

// ==================== 模式切换 ====================
function switchMode(mode) {
  gameState.mode = mode;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.mode-btn[data-mode="${mode}"]`).classList.add('active');
  if (mode === 'choice') {
    dom.choiceSection.style.display = 'block';
    dom.speakSection.style.display = 'none';
    generateChoiceQuestion();
  } else {
    dom.choiceSection.style.display = 'none';
    dom.speakSection.style.display = 'block';
    if (!recognition && !initSpeechRecognition()) {
      dom.speakStatus.textContent = '⚠️ 你的浏览器不支持语音识别功能，请使用Chrome浏览器打开哦~';
      dom.speakStatus.className = 'speak-status error';
    }
    generateSpeakQuestion();
  }
  saveGame();
}

// ==================== 事件绑定 ====================
dom.btnStart.addEventListener('click', () => {
  // 解锁音频上下文（浏览器要求用户手势后才能播放音频）
  getAC();
  const name = dom.nickname.value.trim() || '同学';
  gameState.playerName = name;
  const hadSave = loadGame();
  if (!hadSave || gameState.playerName !== name) {
    if (hadSave && gameState.playerName !== name) {
      gameState.score = 0; gameState.bestStreak = 0; gameState.totalQuestions = 0;
      gameState.totalCorrect = 0; gameState.treeLevel = 0; gameState.streak = 0;
      gameState.history = []; gameState.mode = 'choice'; gameState.filterLevel = 'all';
    }
    gameState.playerName = name;
  }
  dom.playerNameDisplay.textContent = '👤 ' + name;
  dom.startScreen.style.display = 'none';
  dom.gameScreen.style.display = 'block';
  updateGrowthBar(); updateStats();
  displayTreeLevel = gameState.treeLevel;
  targetTreeLevel = gameState.treeLevel;
  drawTree(gameState.treeLevel);
  resizePCanvas();

  // 恢复难度筛选
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const activeFilter = document.querySelector(`.filter-btn[data-level="${gameState.filterLevel}"]`);
  if (activeFilter) activeFilter.classList.add('active');

  // 恢复模式
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.mode-btn[data-mode="${gameState.mode}"]`).classList.add('active');
  switchMode(gameState.mode);
  soundClick();
});

dom.nickname.addEventListener('keydown', e => { if (e.key === 'Enter') dom.btnStart.click(); });

// 模式切换按钮
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (gameState.isAnswering) return;
    switchMode(btn.dataset.mode);
    soundClick();
  });
});

// 难度筛选按钮
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameState.filterLevel = btn.dataset.level;
    gameState.usedWords = [];
    speakWordsUsed = [];
    if (gameState.mode === 'choice') generateChoiceQuestion();
    else generateSpeakQuestion();
    saveGame();
    soundClick();
  });
});

// 选择题
dom.optionsGrid.addEventListener('click', e => {
  const btn = e.target.closest('.btn-option');
  if (!btn || !gameState.isAnswering) return;
  checkAnswer(parseInt(btn.dataset.index));
});

dom.btnSpeak.addEventListener('click', () => {
  if (gameState.currentWord) speakWord(gameState.currentWord.en);
  soundClick();
});

// 跟读模式
dom.btnMic.addEventListener('click', () => {
  if (isRecognizing) { recognition.stop(); return; }
  if (!recognition) { initSpeechRecognition(); if (!recognition) return; }
  dom.speakResult.textContent = '';
  dom.speakScoreDisp.textContent = '';
  dom.speakStars.textContent = '';
  dom.speakStars.className = 'speak-stars';
  startRecognition();
  soundClick();
});

dom.btnListen.addEventListener('click', () => {
  if (gameState.currentWord) speakWord(gameState.currentWord.en);
  soundClick();
});

dom.btnNextSpeak.addEventListener('click', () => {
  generateSpeakQuestion();
  soundClick();
});

// 通用按钮
dom.btnHistory.addEventListener('click', () => { showHistory(); soundClick(); });
dom.btnReset.addEventListener('click', () => {
  if (confirm('确定要重新开始吗？小树和分数都会归零哦~')) { addHistoryRecord(); clearGameData(); saveGame(); }
  soundClick();
});
dom.btnCloseModal.addEventListener('click', hideHistory);
dom.btnCloseModal2.addEventListener('click', hideHistory);
dom.btnClearHistory.addEventListener('click', () => {
  if (confirm('确定清空所有历史记录吗？')) { gameState.history = []; saveGame(); showHistory(); }
  soundClick();
});
dom.historyModal.addEventListener('click', e => { if (e.target === dom.historyModal) hideHistory(); });
dom.milestoneModal.addEventListener('click', e => {
  if (e.target === dom.milestoneModal) dom.milestoneModal.style.display = 'none';
});
dom.btnMilestoneClose.addEventListener('click', () => { dom.milestoneModal.style.display = 'none'; });

window.addEventListener('resize', () => {
  resizePCanvas();
  drawTree(Math.round(displayTreeLevel));
});
window.addEventListener('beforeunload', () => { addHistoryRecord(); saveGame(); });

if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
  // 定时轮询确保加载（部分浏览器不触发 voiceschanged）
  if (!voiceReady) {
    const checkInterval = setInterval(() => {
      if (!voiceReady) loadVoices();
      if (voiceReady) clearInterval(checkInterval);
    }, 200);
    // 5 秒后停止轮询
    setTimeout(() => clearInterval(checkInterval), 5000);
  }
}

// ==================== 初始化 ====================
function init() {
  resizePCanvas();
  displayTreeLevel = 0;
  drawTree(0);

  // 第一次用户交互时解锁音频
  const unlockAudio = () => {
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    // 同时初始化语音合成（部分浏览器需要用户手势才能首次speak）
    if ('speechSynthesis' in window && cachedVoices.length === 0) {
      loadVoices();
    }
  };
  document.addEventListener('click', unlockAudio, { once: false });
  document.addEventListener('keydown', unlockAudio, { once: false });

  const raw = localStorage.getItem(SK);
  if (raw) {
    try {
      const d = JSON.parse(raw);
      if (d.playerName) dom.nickname.value = d.playerName;
    } catch (e) {}
  }
}

init();
console.log('🌳 小树单词成长记 v2 已就绪！');
console.log('📚 外研版六·七年级词汇 | 🎤 跟读模式 | 🎨 全新画风');
console.log('✨ 使用Chrome浏览器获得最佳体验（含语音识别）');
