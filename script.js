const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const ENGLISH_TEXT = {
  '跳到主要內容': 'Skip to main content',
  '慢速城市實證': 'Slower City Evidence',
  '時間': 'Time',
  '威爾斯': 'Wales',
  '安全': 'Safety',
  '證據': 'Evidence',
  '慢一點，': 'Slow down—',
  '真的會': 'will it really',
  '晚很多嗎？': 'cost much time?',
  '城市降速最常遇到的反對理由是「浪費時間」。但在號誌、路口與壅塞主導速度的城市裡，速限不等於平均車速。': 'The first objection to lower urban speed limits is usually “lost time.” But in cities shaped by signals, junctions and congestion, the speed limit is not the average speed.',
  '先算算看你會慢多少': 'Calculate your delay',
  '理論最大差距': 'Theoretical maximum difference',
  '48 秒／公里': '48 seconds / km',
  '僅在全程能穩定維持速限時成立': 'Only when the speed limit could be maintained throughout',
  '01｜先從算術開始': '01 | Start with the arithmetic',
  '48 秒是': '48 seconds is',
  '理論上限，': 'the upper bound,',
  '不是每公里': 'not a fixed cost',
  '固定代價': 'for every kilometre',
  '一公里以50 km/h行駛需72秒，以30 km/h需120秒。差距只有在路況原本容許你全程維持50 km/h時才會出現。': 'One kilometre takes 72 seconds at 50 km/h and 120 seconds at 30 km/h. That full difference appears only where conditions would have allowed 50 km/h all the way.',
  '你的行程會差多少？': 'How much longer is your trip?',
  '行程距離': 'Trip distance',
  '真正能開到50的路段比例': 'Share of the trip that can truly sustain 50',
  '紅綠燈、轉彎、排隊與找車位的時間不受速限直接控制。': 'Time spent at lights, turning, queueing and parking is not directly controlled by the speed limit.',
  '估計增加': 'Estimated increase',
  '分': 'min',
  '秒': 'sec',
  '純理論上限：': 'Pure theoretical maximum: ',
  '城市很少讓你一直開50': 'Cities rarely let you stay at 50',
  '在密集城市，': 'In dense cities,',
  '路口比速限': 'junctions control time',
  '更會「掌控時間」': 'more than speed limits',
  '下列是文章整理的市區平均速度。它們不是速限，而是車輛在整段旅程中的實際平均。': 'These are average urban traffic speeds reported in the source. They are not limits, but averages across the whole journey.',
  '巴黎': 'Paris',
  '倫敦市中心': 'Central London',
  '布魯塞爾': 'Brussels',
  '日間範圍中點': 'Daytime range',
  '速限50 km/h，不代表平均車速50 km/h。': 'A 50 km/h limit does not mean a 50 km/h average.',
  '02｜最大的實地測試之一': '02 | One of the largest real-world tests',
  '威爾斯：': 'Wales:',
  '慢了，': 'slower,',
  '但多數只差': 'but mostly by',
  '不到兩分鐘': 'under two minutes',
  '2023年9月，多數原30 mph道路改為20 mph。Transport for Wales以車載匿名資料比較實施前後。': 'In September 2023, most former 30 mph roads became 20 mph. Transport for Wales compared anonymised in-vehicle data before and after implementation.',
  '條監測路線': 'monitored routes',
  '行駛方向': 'directions',
  '早／晚尖峰': 'AM / PM peaks',
  '個比較案例': 'comparisons',
  '注意：': 'Note: ',
  '是60個比較案例，不是60條不同道路。': 'These are 60 comparisons, not 60 different roads.',
  '加權平均車速': 'Weighted average speed',
  '受監測的20 mph主要通行道路': 'Monitored main through-routes with 20 mph limits',
  '2023夏｜實施前': 'Summer 2023 | Before',
  '2024/25冬｜實施後': 'Winter 2024/25 | After',
  '平均下降': 'Average decrease ',
  '，不是直接降到20 mph。': ', not a direct drop to 20 mph.',
  '行程時間變化': 'Journey-time change',
  '2023春 → 2024秋': 'Spring 2023 → Autumn 2024',
  '增加少於2分鐘：44': 'Increase under 2 minutes: 44',
  '增加2–4分鐘：13': 'Increase of 2–4 minutes: 13',
  '未增加：3': 'No increase: 3',
  '最大增加案例': 'Largest increase',
  '61公里的長距離路線，早尖峰平均行程由1:04:35增至1:08:23。': 'On this 61 km route, the AM peak average rose from 1:04:35 to 1:08:23.',
  '相對增加 5.9%': 'Relative increase: 5.9%',
  '文章較少談到的另一面': 'The less discussed side',
  '稍慢，卻更可預測': 'Slightly slower, more predictable',
  '60個案例中有45個行程時間變異下降。穩定的16分鐘，可能比12至22分鐘之間擺盪更有用。': 'Journey-time variability fell in 45 of 60 comparisons. A reliable 16 minutes may be more useful than a trip ranging from 12 to 22.',
  '實施前': 'Before',
  '較大變異': 'More variable',
  '實施後': 'After',
  '較穩定': 'More stable',
  '03｜多出的一分鐘換到什麼？': '03 | What does the extra minute buy?',
  '速度不是': 'Speed is not',
  '線性的，': 'linear—and',
  '碰撞能量': 'neither is',
  '也不是': 'collision energy',
  '速度從30升到50 km/h是1.67倍，但相同車重下的動能約為2.78倍。': 'Going from 30 to 50 km/h is a 1.67× increase in speed, but roughly 2.78× the kinetic energy at the same vehicle mass.',
  '重播動畫': 'Replay animation',
  '車輛準備駛入': 'Vehicle ready to enter',
  '踩下煞車後，車子還會往前多遠？': 'How far does a car travel after braking begins?',
  '察覺危險': 'Hazard spotted',
  '反應距離': 'Reaction distance',
  '煞車距離': 'Braking distance',
  '在這個例子中，時速 50 公里比時速 30 公里多了 6 公尺的反應距離，踩下煞車後還要多走 8 公尺。': 'Compared with 30 km/h, the car at 50 km/h travels 6 m farther before braking and 8 m farther while braking.',
  '距離參考布魯塞爾官方示例，兩種速度採相同比例尺。車身大小與動畫時間僅供示意。實際距離因反應時間、路況、天候與車況而異。': 'Distances follow the Brussels example and use the same scale for both speeds. Car size and timing are illustrative. Actual distances depend on reaction time, road conditions, weather and vehicle condition.',
  '資料來源': 'Source',
  '開始煞車': 'Braking begins',
  '完全停止': 'Full stop',
  '公尺': 'metres',
  '30 km/h 撞擊': 'Impact at 30 km/h',
  '59 km/h 撞擊': 'Impact at 59 km/h',
  '行人死亡風險估計': 'Estimated pedestrian fatality risk',
  '速度每增加1 km/h，死亡勝算約增加11%': 'Each additional 1 km/h raises the odds of death by about 11%',
  '這裡比較的是': 'This compares ',
  '實際撞擊速度': 'actual impact speed',
  '，不是道路標示的法定速限。資料為 Hussain et al.（2019）的模型估計。': ', not the posted legal limit. Values are model estimates from Hussain et al. (2019).',
  '40座歐洲城市回顧研究': 'Review of 40 European cities',
  '事故': 'Crashes',
  '死亡': 'Deaths',
  '受傷': 'Injuries',
  '這些是城市整體實施後的彙整結果，不代表每座城市都會獲得相同幅度，也不能自動證明所有變化只由降速造成。': 'These are pooled post-implementation results. They do not imply every city will see the same change, nor prove that lower limits alone caused every outcome.',
  '04｜結果並不整齊': '04 | Results are not uniform',
  '有改善，': 'There are gains,',
  '也有反例；': 'and counterexamples;',
  '這才是': 'that is what',
  '城市資料的': 'real urban data',
  '真實樣貌': 'looks like',
  '全部': 'All',
  '混合結果': 'Mixed results',
  '環境': 'Environment',
  '波隆那': 'Bologna',
  '2024–2025道路死亡相較2022–2023下降。': 'Road deaths in 2024–2025 fell relative to 2022–2023.',
  '但2025年行人死亡增至7人，自行車事故亦上升20.3%。': 'Yet pedestrian deaths rose to seven in 2025, while cyclist crashes increased by 20.3%.',
  '初步下降': 'Initial decline',
  '官方監測顯示實施後首12個月，20與30 mph道路傷亡下降26.2%。': 'Official monitoring found casualties on 20 and 30 mph roads fell 26.2% in the first 12 months.',
  '報告明示：至少需要3年資料才能做穩健判斷。': 'The report states that at least three years of data are needed for robust judgement.',
  '赫爾辛基': 'Helsinki',
  '截至2025年7月，連續12個月道路交通死亡為零。': 'By July 2025, the city had recorded zero road deaths for 12 consecutive months.',
  '多項交通政策共同作用，不能只歸因於30 km/h。': 'Multiple transport policies contributed; the result cannot be attributed to 30 km/h alone.',
  '阿姆斯特丹': 'Amsterdam',
  '新設30 km/h道路的機動車事故減少。': 'Motor-vehicle crashes fell on roads newly limited to 30 km/h.',
  '2026研究未測得可歸因於降速的NO₂改善。': 'A 2026 study found no measurable NO₂ improvement attributable to the lower limit.',
  '時間無顯著差異': 'No significant time effect',
  '12條典型路線未見顯著行程時間影響。': 'Twelve typical routes showed no significant journey-time effect.',
  '2024死亡數未低於前三年平均，重傷更高。': 'Deaths in 2024 did not fall below the prior three-year average, and serious injuries were higher.',
  '2022年整體路網實測噪音改善有限。': 'Network-wide measurements in 2022 found only limited noise improvement.',
  '特定河岸白天改善1.4 dB、夜間約3 dB。': 'One riverside site improved by 1.4 dB by day and about 3 dB at night.',
  '05｜政策不只面對物理，也面對感受': '05 | Policy faces perception as well as physics',
  '安全改善，': 'Safer outcomes',
  '不保證民眾': 'do not guarantee',
  '會買單': 'public support',
  '2020｜支持住宅區20 mph': '2020 | Supported 20 mph on residential streets',
  '2024｜反對已實施政策': '2024 | Opposed the implemented policy',
  '兩次調查的題目、範圍與時間不同，不能視為同一群人的前後態度變化。': 'The two surveys differed in wording, scope and timing, so they are not a before-and-after measure of the same people.',
  '公車營運的代價': 'Cost to bus operations',
  '約 +20 秒／公里': 'About +20 seconds / km',
  '蘇黎世運輸規劃指引的假設值。部分路線可能需要增加車輛；阿姆斯特丹則回報延誤小於預期或未發生。主幹道與公車走廊需要逐路評估。': 'This is an assumption from Zurich transport-planning guidance. Some routes may need an extra vehicle; Amsterdam reported delays below expectations or none. Main roads and bus corridors require route-by-route assessment.',
  '06｜讀懂證據，而不是只收集數字': '06 | Read the evidence, not just the numbers',
  '「實施後下降」': '“Lower after implementation”',
  '不等於': 'does not mean',
  '「完全因政策': '“caused entirely',
  '而下降」': 'by the policy”',
  '資料事實': 'Data fact',
  '威爾斯60個比較案例中，57個平均行程時間增加。': 'Mean journey time rose in 57 of the 60 Welsh comparisons.',
  '合理詮釋': 'Reasonable interpretation',
  '多數增加不到兩分鐘，因此對典型行程的影響可能有限。': 'Most increases were under two minutes, so the effect on a typical trip may be limited.',
  '尚待證明的因果': 'Causality not yet proven',
  '傷亡下降可能與降速相關，但也受交通量、天候、執法、道路改造與長期趨勢影響。': 'Fewer casualties may relate to lower speeds, but traffic volume, weather, enforcement, street redesign and long-term trends also matter.',
  '別只看平均車速': 'Do not look only at mean speed',
  '第85百分位車速': '85th-percentile speed',
  '速度分布': 'Speed distribution',
  '停止時間占比': 'Share of stopped time',
  '行程時間變異': 'Journey-time variability',
  '尖峰／離峰': 'Peak / off-peak',
  '交通量': 'Traffic volume',
  '平均值很方便，也很會藏東西。好的評估要同時看分布、變異與不同道路情境。': 'Averages are convenient—and good at hiding things. Strong evaluation also examines distributions, variability and different road contexts.',
  '07｜從速限標誌走向道路設計': '07 | From speed-limit signs to street design',
  '讓30 km/h': 'Make 30 km/h',
  '成為': 'the most natural',
  '最自然的': 'driving',
  '駕駛選擇': 'choice',
  '如果道路寬闊筆直、視線毫無遮蔽，卻只靠一面30的牌子要求駕駛克制，實體介面的意符與規則其實互相矛盾。': 'If a street is wide, straight and visually open, yet relies on one “30” sign to demand restraint, the physical interface contradicts the rule.',
  'AI 概念影像': 'AI concept image',
  '車道窄化': 'Lane narrowing',
  '縮短行人穿越距離，也用空間尺度讓駕駛感覺「這裡不適合加速」。可透過路緣外推、停車帶或實體分隔達成。': 'Shortens pedestrian crossings and uses spatial scale to signal that acceleration is inappropriate. It can be achieved with curb extensions, parking lanes or physical separators.',
  '抬升式穿越道': 'Raised crossing',
  '讓車輛「跨越人行空間」，而不是讓行人下到車道。垂直高差會實際迫使車輛減速，亦強化行人優先的空間語意。': 'Makes vehicles cross pedestrian space rather than sending people down into the road. The level change physically slows traffic and reinforces pedestrian priority.',
  '曲折車道': 'Chicane',
  '以交錯的路緣外推或安全島形成S形行車路徑，打斷長直線帶來的加速暗示。轉折尺度必須兼顧公車與緊急車輛。': 'Alternating curb extensions or islands create an S-shaped path and interrupt the acceleration cue of a long straight. Geometry must still accommodate buses and emergency vehicles.',
  '植栽與街道樹': 'Planting and street trees',
  '樹冠與植栽帶建立邊界感，使道路在視覺上變窄；搭配路緣外推時，還能縮短穿越距離。需維持路口視距與照明。': 'Tree canopies and planting strips create edges that visually narrow the street. Combined with curb extensions, they also shorten crossings. Sightlines and lighting must be maintained.',
  '共享鋪面': 'Shared surface',
  '取消傳統車道與人行道的明顯高差，以材質、家具和植栽暗示不同使用區。適合低流量環境，無障礙辨識與視障者導引需特別設計。': 'Removes the conventional level difference between carriageway and footway, using materials, furniture and planting to suggest zones. Best for low traffic; accessibility and guidance for visually impaired users require special care.',
  '我們如何透過街道空間、環境線索與交通服務的重新設計，在維持合理移動效率的同時，引導駕駛者自然降低車速，並提升所有道路使用者的安全與生活品質？': 'How might we redesign street space, environmental cues and transport services so drivers slow naturally, while preserving reasonable mobility and improving safety and quality of life for everyone?',
  '結論': 'Conclusion',
  '典型城市行程': 'A typical urban trip',
  '通常只多': 'usually adds only',
  '一、兩分鐘；': 'a minute or two;',
  '但是否值得，': 'whether it is worthwhile',
  '不只是一道': 'is more than',
  '除法題。': 'a division problem.',
  '30 km/h最適合行人、騎士頻繁出現的住宅與商業街道。主幹道、公車走廊與人車完全分離道路，則需要逐路評估。政策成敗也取決於道路是否真的被設計成「開30很自然」。': '30 km/h is best suited to residential and commercial streets where people frequently walk, cycle and cross. Main roads, bus corridors and fully separated routes require individual assessment. Success also depends on whether the street is designed so 30 feels natural.',
  '用你的行程再算一次': 'Calculate your trip again',
  '資料來源與判讀範圍': 'Sources and scope of interpretation',
  '（本文的城市案例與跨城市彙整來源）': ' (source for the city cases and cross-city synthesis)',
  '（威爾斯數據已對照官方報告）': ' (Welsh figures cross-checked against the official report)',
  'Yannis & Michelaraki（2024），歐洲40座城市之30 km/h政策回顧研究。': 'Yannis & Michelaraki (2024), review of 30 km/h policies across 40 European cities.',
  '除威爾斯官方報告外，其他城市數據依據使用者提供的 Cities Forum 文章整理，尚未在本網站製作過程中逐筆回溯其原始研究。資料顯示關聯，不應自動解讀為單一政策的因果效果。': 'Apart from the official Welsh report, other city figures were compiled from the supplied Cities Forum article and were not individually traced back to every original study during production. The data show associations and should not automatically be read as causal effects of one policy.',
  '本網頁作者為': 'Website author: ',
  '國立臺北科技大學（NTUT）': 'National Taipei University of Technology (NTUT)',
  '僅供設計研究與教學使用；課程教學創新設計碩士班「數據啟發設計思考': 'For design research and teaching only; interactive data story for the Master’s Program in Innovation and Design course “',
  '」互動資料敘事主題。': '.”',
  '聯絡方式：': 'Contact: ',
  '回到頁首': 'Back to top'
};

const ENGLISH_ATTRIBUTES = {
  '回到頁首': 'Back to top',
  '章節導覽': 'Section navigation',
  '語言切換': 'Language switch',
  '50與30公里速限的道路動畫': 'Animated roads comparing 50 and 30 km/h',
  '60個行程時間比較案例': '60 journey-time comparisons',
  '行程時間可靠度示意': 'Journey-time reliability illustration',
  '選擇速度': 'Select speed',
  '重播煞車動畫': 'Replay braking animation',
  '城市案例篩選': 'Filter city cases',
  '道路兩側緣石外推，使汽車通行空間明顯縮窄的街道設計示意': 'Street design with curb extensions that visibly narrow the vehicle lane',
  '人行道高度連續延伸並跨越車道，汽車需經過緩坡的抬升式行人穿越道示意': 'Raised pedestrian crossing that continues the footway level across the road',
  '交錯路緣外推形成S形車輛行駛路徑的曲折車道設計示意': 'Chicane design using alternating curb extensions to create an S-shaped vehicle path',
  '街道樹與路緣植栽形成視覺窄化並縮短穿越距離的街道設計示意': 'Street trees and curbside planting that visually narrow the road and shorten crossings',
  '無高差路緣並以連續鋪面供行人自行車和低速車輛共同使用的街道示意': 'Shared-surface street with continuous paving for pedestrians, cyclists and low-speed vehicles',
  '30 或 50 km/h？以威爾斯官方監測與歐洲城市資料，理解慢速城市真正付出的時間與換得的安全。': '30 or 50 km/h? Official Welsh monitoring and European city data reveal the real time cost—and safety value—of slower cities.'
};

const staticTextNodes = [];
const attributeRecords = [];
let currentLanguage = localStorage.getItem('city-speed-language') === 'en' ? 'en' : 'zh-Hant';

function translate(key) {
  return currentLanguage === 'en' ? (ENGLISH_TEXT[key] || key) : key;
}

function captureTranslatableContent() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const value = node.nodeValue;
    const trimmed = value.trim();
    if (!trimmed || !ENGLISH_TEXT[trimmed]) continue;
    staticTextNodes.push({ node, original: value, key: trimmed });
  }
  $$('[aria-label], img[alt], meta[name="description"]').forEach(element => {
    ['aria-label', 'alt', 'content'].forEach(attribute => {
      const value = element.getAttribute(attribute);
      if (value && ENGLISH_ATTRIBUTES[value]) attributeRecords.push({ element, attribute, value });
    });
  });
}

function applyStaticLanguage() {
  staticTextNodes.forEach(({ node, original, key }) => {
    if (currentLanguage !== 'en') {
      node.nodeValue = original;
      return;
    }
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    const translated = ENGLISH_TEXT[key];
    node.nodeValue = `${leading}${translated}${translated.endsWith('“') ? '' : trailing}`;
  });
  attributeRecords.forEach(({ element, attribute, value }) => {
    element.setAttribute(attribute, currentLanguage === 'en' ? ENGLISH_ATTRIBUTES[value] : value);
  });
  document.title = currentLanguage === 'en'
    ? '30 or 50 km/h? The real time cost of a slower city'
    : '30 或 50 km/h？慢速城市的時間真相';
  document.documentElement.lang = currentLanguage;
}

const distance = $('#distance');
const openShare = $('#openShare');

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return currentLanguage === 'en'
    ? `${mins}m ${String(secs).padStart(2, '0')}s`
    : `${mins}分${String(secs).padStart(2, '0')}秒`;
}

function updateCalculator() {
  const km = Number(distance.value);
  const share = Number(openShare.value) / 100;
  const theoretical = km * 48;
  const estimate = theoretical * share;
  const mins = Math.floor(estimate / 60);
  const secs = Math.round(estimate % 60);
  $('#distanceOut').textContent = `${km} km`;
  $('#openShareOut').textContent = `${Math.round(share * 100)}%`;
  $('#lossMinutes').textContent = mins;
  $('#lossSeconds').textContent = String(secs).padStart(2, '0');
  $('#maxLoss').textContent = formatDuration(theoretical);
  $('#calcExplain').textContent = currentLanguage === 'en'
    ? `For a ${km} km trip, assume ${(km * share).toFixed(1)} km could otherwise sustain 50 km/h.`
    : `${km}公里行程中，假設${(km * share).toFixed(1)}公里原本可穩定維持50 km/h。`;
  $('#comparisonFill').style.width = `${Math.max(2, share * 100)}%`;
}

distance.addEventListener('input', updateCalculator);
openShare.addEventListener('input', updateCalculator);
updateCalculator();

const dotGrid = $('#dotGrid');
const dotClasses = [
  ...Array(44).fill('under'),
  ...Array(13).fill('over'),
  ...Array(3).fill('flat')
];
dotClasses.forEach((type, index) => {
  const dot = document.createElement('span');
  dot.className = `journey-dot ${type}`;
  dot.style.transitionDelay = `${index * 12}ms`;
  dotGrid.appendChild(dot);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    if (entry.target.classList.contains('distribution')) {
      $$('.journey-dot', entry.target).forEach(dot => dot.classList.add('show'));
    }
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.14 });

$$('.reveal').forEach(el => revealObserver.observe(el));

const stoppingRoad = $('#stoppingRoad');
const stopCar = $('#stopCar');
const brakeTrace = $('#brakeTrace');
const motionStatus = $('#motionStatus');
const motionStatusWrap = motionStatus.parentElement;
let carAnimation;
let traceAnimation;
let motionTimers = [];

function setMotionStatus(text, state = '') {
  motionStatus.textContent = text;
  motionStatusWrap.classList.toggle('is-braking', state === 'braking');
  motionStatusWrap.classList.toggle('is-stopped', state === 'stopped');
}

function clearMotion() {
  carAnimation?.cancel();
  traceAnimation?.cancel();
  motionTimers.forEach(clearTimeout);
  motionTimers = [];
}

function playStoppingAnimation() {
  clearMotion();
  const fast = stoppingRoad.dataset.speed === '50';
  const brakePoint = $('#brakePoint').offsetLeft;
  const stopPoint = $('#stopPoint').offsetLeft;
  const carHalf = stopCar.offsetWidth / 2;
  const approachEnd = Math.max(0, brakePoint - carHalf);
  const stopAt = Math.max(approachEnd, stopPoint - carHalf);
  const hazard = $('#hazardPoint').offsetLeft;
  const reaction = fast ? 14 : 8;
  const braking = fast ? 13 : 5;
  const entry = Math.round(1000 * (hazard + 70 - carHalf) / Math.max(1, brakePoint - hazard));
  const approachDuration = entry + 1000;
  const brakingDuration = Math.round(2000 * braking / reaction);
  const stopped = () => currentLanguage === 'en'
    ? `Full stop · Reaction: ${reaction} m · Braking: ${braking} m`
    : `完全停止｜反應距離 ${reaction} 公尺・煞車距離 ${braking} 公尺`;
  $('#reactionDistance').textContent = reaction;
  $('#stopDistance').textContent = braking;

  stopCar.style.left = '-70px';
  brakeTrace.style.width = '0px';
  setMotionStatus(currentLanguage === 'en'
    ? `${fast ? '50' : '30'} km/h: vehicle approaching steadily`
    : `${fast ? '50' : '30'} km/h：車輛穩定駛入`);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stopCar.style.left = `${stopAt}px`;
    brakeTrace.style.width = `${Math.max(0, stopPoint - brakePoint)}px`;
    setMotionStatus(stopped(), 'stopped');
    return;
  }

  motionTimers.push(setTimeout(() => setMotionStatus(
    currentLanguage === 'en' ? 'Hazard spotted · Reacting' : '察覺危險，尚未踩下煞車'
  ), entry));
  carAnimation = stopCar.animate([
    { left: '-70px', offset: 0, easing: 'linear' },
    { left: `${approachEnd}px`, offset: approachDuration / (approachDuration + brakingDuration), easing: 'cubic-bezier(.333,.667,.667,1)' },
    { left: `${stopAt}px`, offset: 1 }
  ], {
    duration: approachDuration + brakingDuration,
    fill: 'forwards'
  });

  traceAnimation = brakeTrace.animate([
    { width: '0px' },
    { width: `${Math.max(0, stopPoint - brakePoint)}px` }
  ], {
    delay: approachDuration,
    duration: brakingDuration,
    easing: 'cubic-bezier(.333,.667,.667,1)',
    fill: 'forwards'
  });

  motionTimers.push(setTimeout(() => setMotionStatus(
    currentLanguage === 'en' ? 'Past the braking point; decelerating' : '通過煞車點，開始減速滑行',
    'braking'
  ), approachDuration));
  motionTimers.push(setTimeout(() => setMotionStatus(
    stopped(),
    'stopped'
  ), approachDuration + brakingDuration));
}

function selectSpeed(speed) {
  $$('.speed-button').forEach(btn => {
    const selected = btn.dataset.speed === speed;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
  stoppingRoad.dataset.speed = speed;
  requestAnimationFrame(playStoppingAnimation);
}

$$('.speed-button').forEach(button => {
  button.addEventListener('click', () => selectSpeed(button.dataset.speed));
});

$('#replayBrake').addEventListener('click', playStoppingAnimation);

const stoppingObserver = new IntersectionObserver((entries, observer) => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  playStoppingAnimation();
  observer.disconnect();
}, { threshold: .45 });
stoppingObserver.observe($('.stopping-stage'));
if ('ResizeObserver' in window) {
  let width = stoppingRoad.clientWidth;
  new ResizeObserver(() => {
    if (width === stoppingRoad.clientWidth) return;
    width = stoppingRoad.clientWidth;
    playStoppingAnimation();
  }).observe(stoppingRoad);
}

$$('.case-button').forEach(button => {
  button.addEventListener('click', () => {
    $$('.case-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    $$('.case-card').forEach(card => {
      const visible = filter === 'all' || card.dataset.tags.split(' ').includes(filter);
      card.classList.toggle('hide', !visible);
    });
  });
});

function updateProgress() {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollRange = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  $('#progressBar').style.width = `${scrollRange ? (scrollTop / scrollRange) * 100 : 0}%`;
}

const sections = $$('[data-nav]');
const navLinks = $$('.topbar nav a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const key = entry.target.dataset.nav;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${key}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

function setLanguage(language, remember = true) {
  currentLanguage = language === 'en' ? 'en' : 'zh-Hant';
  applyStaticLanguage();
  $$('.language-button').forEach(button => {
    const selected = button.dataset.language === currentLanguage;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  if (remember) localStorage.setItem('city-speed-language', currentLanguage);
  updateCalculator();
  playStoppingAnimation();
}

captureTranslatableContent();
$$('.language-button').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
setLanguage(currentLanguage, false);
