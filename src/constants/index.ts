import type {
  HireReceipt,
  HireReview,
  Photo,
  SiteConfig,
  NavLink,
  WorkItem,
  EducationItem,
  JourneyEntry,
  RecordEntry,
  Offer,
  HireService,
  HireStep,
  SkillGroup,
} from '@/types'

export const SITE_CONFIG: SiteConfig = {
  name: 'alaner652',
  handle: 'alaner652',
  url: 'https://alaner652.com',
  github: 'https://github.com/alaner652',
  instagram: 'https://www.instagram.com/alaner652/',
  threads: 'https://www.threads.com/@alaner652',
  discord: 'alaner652',
  email: 'hhgg12661@gmail.com',
  avatar: '/avatar-plush.jpg',
  heroPhoto: undefined,
  description:
    'small R（alaner652），台北的軟體工程師。設計並交付組織實際在用的資訊系統，也在大學電算中心做授權範圍內的資安與內部自動化。',
  location: 'Taipei',
  timezone: 'GMT+8',
  copyright: '© 2026 small R · 台北',
}

export const NAV_LINKS: NavLink[] = [
  { label: '關於', href: '/about' },
  { label: '做過的東西', href: '/projects' },
  { label: '心得分享', href: '/blog' },
  { label: '履歷', href: '/resume' },
  { label: '接案', href: '/hire' },
]

export const ABOUT_WHO =
  'small R，網路上叫 alaner652。國中自己摸 Roblox Studio，2022 年開始接 Roblox 案子；後來自己做產品，前端、後端、部署一個人包。2026 年因為通報校務系統的漏洞被電算中心找進去，在授權範圍內做資安和內部自動化，接著替學校設計並交付了電腦教室借用系統 LabSlot 和線上學習平台 Testa LMS。現在想做的是組織真的在用的系統，也在學怎麼把技術變成能長期經營的產品。'

export const ABOUT_WORDS = {
  lead: '喜歡的東西一直在換：一開始是遊戲，後來是網頁，現在是資安。家裡沒有人做資訊，也沒補習班，每一段都是自己查資料摸出來的。下面幾句是一路上真的學到的，不是想出來的。',
  lines: [
    { text: '只要查得到答案，就能做出來。', from: '國中第一次打開 Roblox Studio' },
    { text: '做出來不等於有人要。', from: 'Roblox 接案' },
    { text: '「跑得起來」和「撐得住」是兩件事。', from: 'Foodie AI 後端掛掉之後' },
    { text: '看得到問題，不代表有權限去動它。', from: '校電算中心' },
  ],
}

export const OFFERS: Offer[] = [
  {
    verb: '做出來',
    label: '端到端交付',
    description:
      '從需求、架構、前後端到部署維運，一個人做完。LabSlot 已在校內上線，Testa LMS 已部署到學校的 VM。',
  },
  {
    verb: '守得住',
    label: '資安與可靠性',
    description:
      '用攻擊者的方式看自己做的東西。在校務系統找到 IDOR，負責任揭露後受邀進電算中心修補；交付的系統都有備份，還原實際演練過。',
  },
  {
    verb: '接得上',
    label: '系統整合',
    description:
      '把沒有文件的既有系統摸清楚，接上去而不動它。LabSlot 和 Testa LMS 都只唯讀讀取學校的資料庫，學校原本的系統一行都沒改。',
  },
]

export const HIRE = {
  lead: 'Roblox 腳本師，專長是戰鬥系統：連段、技能、打擊感、FPS 框架，也能接整個遊戲。2022 年開始接案、2024 年起正式收費，現在是 CubexStudios 的首席腳本師。',
  reviews: [
    {
      name: 'King Croc',
      image: '/proof/reviews/king-croc.png',
      width: 944,
      height: 126,
      text: '10/10, great services with smooth scripting. Exceeds heavily with combat based requests, has a nice personality and is easy to communicate to. I highly recommend.',
    },
    {
      name: 'Handly',
      image: '/proof/reviews/handly.png',
      width: 1020,
      height: 107,
      text: 'Small R, thank you for that combat system 🙏 It works very well, your prices are the best that I found on the market. I will contact you in the future for more scripts',
    },
    {
      name: 'DiaszVFX',
      image: '/proof/reviews/diaszvfx.png',
      width: 706,
      height: 154,
      text: '11/10 Small R is deffinitely who anyone should go to when script related stuff is needed, the combat looks sick and makes the game enjoyable and it was delivered in a shorter time in comparison to past developers i worked with, overall, great scripter!',
    },
    {
      name: 'killer91',
      image: '/proof/reviews/killer91.png',
      width: 762,
      height: 161,
      text: '100/10, Small R is the best scripter I know and even then he is constantly improving and learning more things. The combat and skills he makes look really cool, and just from seeing what he has made I can imagine how clean the code is. I can tell he puts a lot of effort into his work and into learning new skills',
    },
    {
      name: 'pi派萌',
      image: '/proof/reviews/pi-pai-meng.png',
      width: 1033,
      height: 85,
      text: 'SmallR是我在進行多次合作中，最愉快的一次，他寫的腳本非常順暢，並完美的完成我的所有需求，因此我十分推薦他跟您做合作',
    },
  ] satisfies HireReview[],
  receipts: [
    {
      image: '/proof/receipts/paypal-1.jpg',
      amount: '+$95.30 USD',
      width: 1170,
      height: 347,
      who: 'H. P.',
      month: 1,
      day: 20,
    },
    {
      image: '/proof/receipts/paypal-2.jpg',
      amount: '+$15.00 USD',
      width: 1170,
      height: 339,
      who: 'J. C.',
      month: 4,
      day: 6,
      memo: 'Good work 👍 Taiwan #1',
    },
    {
      image: '/proof/receipts/paypal-3.jpg',
      amount: '+NT$2,014',
      width: 1170,
      height: 359,
      who: 'J. C.',
      month: 5,
      day: 7,
      memo: 'Love you brother keep up the great wo…',
    },
    {
      image: '/proof/receipts/paypal-4.jpg',
      amount: '+$35.00 USD',
      width: 1170,
      height: 327,
      who: 'J. C.',
      month: 5,
      day: 29,
      memo: 'Keep up the great work',
    },
    {
      image: '/proof/receipts/robux-1.jpg',
      width: 1276,
      height: 688,
      amount: 'R$25,000',
      who: 'dunny',
      month: 2,
      day: 11,
    },
    {
      image: '/proof/receipts/robux-2.jpg',
      width: 1296,
      height: 706,
      amount: 'R$3,000',
      who: 'dunny',
      month: 2,
      day: 20,
    },
  ] satisfies HireReceipt[],
  studio:
    '2024 年開始替 CubexStudios 寫腳本，委託過劍類戰鬥系統（Sword System）。後來成為首席腳本師，2026 年起一起做工作室自己的遊戲。',
  services: [
    {
      label: '戰鬥系統',
      description:
        '連段、技能、格擋與閃避、處決、打擊感（鏡頭震動、受擊硬直、特效時機），也做過 FPS 框架。傷害和判定放在伺服器算，客戶端只送「我出招了」，exploit 改不了結果。客戶的評價裡最常被提到的就是這一塊。',
      deliverable: '接得進你專案的戰鬥模組',
      examples: ['soullike'],
    },
    {
      label: '遊戲系統',
      description:
        '養成、背包、抽卡與合成、Boss、排行榜、每日任務、存檔。存檔用 ProfileStore 鎖 session，每個 remote 都先做頻率限制、型別、所有權和餘額檢查才寫入。',
      deliverable: '可以直接接上的系統模組',
      examples: ['Cooking Game'],
    },
    {
      label: '整個遊戲',
      description:
        '從企劃、系統、UI 到上線後看數據調整。Build The Cat Gunner 就是一個人（AI 輔助）從開工做到上架。也可以只接你缺的那一塊。',
      deliverable: '能上架的遊戲',
      examples: ['Build The Cat Gunner'],
    },
  ] satisfies HireService[],
  servicesNote:
    '在編輯器寫 strict Luau，Lune 跑自動化測試，Rojo 同步進 Studio；可調的數值都放在 config。',
  steps: [
    {
      label: '聊需求',
      description:
        'Discord 傳訊息說你要做什麼系統、什麼類型的遊戲、大概什麼時候要。有參考影片最好，不用寫規格書。',
    },
    {
      label: '報價',
      description:
        '按案報價，PayPal 收款。範圍和交付物先講清楚，之後加東西另外算，不會做到一半改價。',
    },
    {
      label: '開發',
      description:
        '先做一個能動的版本錄給你看，再往上加。有進度就更新，不會消失兩個禮拜然後交一包東西。',
    },
    {
      label: '交付',
      description:
        '程式碼歸你：可以是 Rojo 專案，也可以直接放進你的 place。數值放在 config，會說明怎麼調。交付後約定期限內的問題我處理。',
    },
  ] satisfies HireStep[],
  notes: [
    {
      q: '可以用英文溝通嗎？',
      a: '可以。合作過的開發者大多在國外，一直都是全英文溝通。',
    },
    {
      q: '多久能做完？',
      a: '看範圍。報價時會一起給時程，做不到的不會先答應。',
    },
    {
      q: '做完之後東西是誰的？',
      a: '你的。我只留作品集展示的權利，而且會先問過你；要保密的案子就不放。',
    },
    {
      q: 'Roblox 以外的也接嗎？',
      a: '接。網頁產品、LINE Bot、自動化、系統整合、授權範圍內的資安檢測都做過，案例在作品集。',
    },
  ],
  cases: ['soullike', 'Build The Cat Gunner', 'Cooking Game'],
}

export const WORK_ITEMS: WorkItem[] = [
  {
    status: '校內上線',
    tone: 'live',
    category: 'Web',
    slug: 'labslot',
    featured: true,
    title: 'LabSlot',
    result: '替學校做的電腦教室借用系統，部署在校內伺服器；學校原本的系統一行都沒改。',
    description:
      '教職員用學校帳號登入，看每間電腦教室一週的課表和已借出的節次，按節申請、管理員審核。課表與身分從學校資料庫唯讀讀取，申請與紀錄存在自己的 SQLite；前後端打包成一個 jar，用 Docker 部署在學校的 Ubuntu 伺服器。每個選擇都先問一句：沒有人盯著的時候，它撐得住嗎？',
    metrics: ['Java', 'Spring Boot', 'React', 'TypeScript', 'SQLite', 'Docker'],
    link: 'https://labslot.tpcu.edu.tw/',
    preview: '/shots/works/labslot/cover.jpg',
    coverTone: 'light',
    gallery: ['/shots/works/labslot/more-1.jpg', '/shots/works/labslot/more-2.jpg'],
  },
  {
    status: '已部署，待啟用',
    tone: 'open',
    category: 'Web',
    slug: 'testa-lms',
    featured: true,
    title: 'Testa LMS',
    result:
      '替學校做的線上學習平台，課程、作業、成績和考試在同一個地方。筆電當伺服器壓到一萬人同時使用沒有壞，完成復原演練，還沒正式啟用。',
    description:
      '老師在課程裡放教材、出作業、開討論、辦考試；學生用學校帳號登入，交作業、作答、看成績。名單和課程每天從學校資料庫唯讀同步，學校的系統停了，課程照常能用。考試的計時、交卷、批改只在伺服器做，送給學生的試卷不含答案；選擇與填空自動批改，申論題由一到多位老師匿名評分。整套用 Docker Compose 跑在一台主機上，資料都在 PostgreSQL，每天備份；沒有 Redis、沒有訊息佇列，6,000 人同時使用時回應還在 0.2 秒。',
    metrics: ['Java', 'Spring Boot', 'Vue', 'PostgreSQL', 'Docker'],
    preview: '/shots/works/testa-lms/cover.jpg',
    video: '/shots/works/testa-lms/intro.mp4',
    coverTone: 'light',
    gallery: [1, 2, 3].map((n) => `/shots/works/testa-lms/more-${n}.jpg`),
  },
  {
    status: '開源',
    tone: 'open',
    category: 'Web',
    slug: 'testa',
    title: 'Testa',
    result: '開源的線上考試系統：在正式環境的映像檔上驗過 300 人同時作答與斷網考完一整場。Testa LMS 的考試功能從這裡來。',
    description:
      '教師出題、承辦人排考試並印登入單，考生在電腦教室用准考證號和登入碼作答；選擇與填空自動批改，申論題由一到多位老師匿名評分。計時、交卷、批改都只在伺服器做，送給考生的試卷不含答案。整套跑在一台主機上，有沒有外網都能運作；另有選用的 AI 匯入，用本機小模型把舊考卷整理成題目，答案只採用原檔裡寫的。',
    metrics: ['Java', 'Spring Boot', 'Vue', 'PostgreSQL', 'Docker'],
    link: 'https://github.com/alaner652/tpcu-testa',
    preview: '/shots/works/testa/cover.jpg',
    video: '/shots/works/testa/intro.mp4',
    coverTone: 'light',
    gallery: [1, 2, 3].map((n) => `/shots/works/testa/more-${n}.jpg`),
  },
  {
    status: '黑客松佳作',
    tone: 'open',
    category: 'AI',
    slug: 'taipei-codefest',
    featured: true,
    title: '城市通安心助手',
    result:
      '城市通服務太多，一般人都難下手，身障者和長者更難；所以不只做 agent，也讓整個服務用得了。2026 臺北城市通微服務大黑客松佳作。',
    description:
      '城市通裡的無障礙助理：說一句話或點一下，就能找到無障礙廁所、身障車位，或帶著已知的資料前往台北通服務，確認後才前往、不代為送出。agent 之外也補上無障礙：螢幕閱讀器讀得到、字級可放大、震動與語音回饋。模型在手機本機執行，對話不送雲端。第一次參加，五人團隊；我負責提案發想、agent 設計和工具串接，從 MVP 做起，把台北通服務和開放資料包成唯讀工具。',
    highlights: [
      'MVP 是我先寫的：把台北通服務包成唯讀 MCP 工具、接上 Claude，先把構想跑起來；驗證可行後改成直接函式呼叫，才能在瀏覽器和手機上跑。',
      '跟業師討論後調整串接方式，降低後續維護門檻：服務和開放資料一律包成唯讀工具，逾時、快取、格式驗證交給同一層讀取處理。',
      '模型碰不到網址和定位：網址只來自程式內的清單，座標只在瀏覽器裡算距離。',
      '只做唯讀：查詢直接顯示，其他動作先讓使用者確認；會送件、付款或顯示個資的頁面只給連結。',
      '提出共用服務工具庫的方向：由主機上的模型把頁面或 API 文件逐步解析成工具，新服務不用一個個手動串。團隊照這個方向重構，由隊友實作。',
    ],
    lessons: [
      '團隊合作本身是要學的能力。以前多半一個人做到底，這次很多時間花在對齊和整合。',
      'AI 讓開發變快，也放大理解落差：沒有底層經驗，很難分辨方案是對的還是只是「能跑」。',
      '做出來離能上線還很遠：只支援 Android、部分服務還是示範資料，架構也還有點拼湊。',
    ],
    metrics: ['TypeScript', 'Vue', 'MCP', 'Vitest'],
    link: 'https://github.com/Twcat0503/2026_taipei_codefest',
    preview: '/shots/works/taipei-codefest/cover-2.jpg',
    gallery: [
      '/shots/works/taipei-codefest/more-1.jpg',
      '/shots/works/taipei-codefest/award.jpg',
      '/shots/works/taipei-codefest/certificate.jpg',
    ],
  },
  {
    status: '運作中',
    tone: 'live',
    category: '遊戲',
    slug: 'build-the-cat-gunner',
    title: 'Build The Cat Gunner',
    result: '接案之後第一款自己發行的 Roblox 遊戲。',
    description:
      "帶著貓咪小隊一路打：擲骰合成槍枝從 D 升到 XX，每 10 關一隻 Boss，打到底就重生再來。接案之後第一款以 Alaner's Studio 名義自己發行的遊戲，2026 年 10 月上線。",
    metrics: ['Luau', 'Roblox Studio'],
    link: 'https://www.roblox.com/games/104411764341408',
    preview: '/shots/works/build-the-cat-gunner/cover.png',
    gallery: [1, 2].map((n) => `/shots/works/build-the-cat-gunner/more-${n}.png`),
  },
  {
    status: '開源',
    tone: 'open',
    category: 'AI',
    slug: 'tpcu-mcp',
    title: 'TPCU MCP',
    result: '在 AI 對話裡直接問「我這週有什麼課」「上個月缺了幾節」，不用再進校務系統一頁一頁點。',
    description:
      '同一件事做到第三版：先是把缺勤畫成圖推到 Discord 的 Easy TPCU，再是有自己後端的 Agora-AI，最後發現不需要後端，做成 MCP server。把校務系統的課表、缺曠、成績、請假、工讀考勤包成 MCP 工具，Claude Code、Claude Desktop 這類支援 MCP 的 AI 應用可以直接在對話裡查和操作。stdio transport、零額外後端；帳密只在記憶體，不落地。有副作用的工具帶 destructiveHint，要先向使用者確認。頁面流程和解析規則延用 Agora-AI，用 TypeScript 重寫成獨立專案。',
    metrics: ['TypeScript', 'MCP', 'Vitest'],
    link: 'https://github.com/alaner652/tpcu-mcp',
    preview: '/shots/works/tpcu-mcp/cover.jpg',
  },
  {
    status: '運作中',
    tone: 'live',
    category: 'Web',
    slug: 'girls-band-shot',
    title: '一句一幀',
    result: '少女樂隊動畫的台詞圖庫：五部作品一集一集翻，或打一句台詞找到那一幕，存成截圖或 GIF。',
    description:
      '每一句台詞都是一張圖。可以照作品和集數翻，也可以打一句台詞直接找到那個畫面，存成圖片或 GIF 當梗圖用，或複製圖片網址貼出去。台詞不用記得一字不差：同音字、差一兩個字，或一句話被字幕切成兩句，都找得到。原本是一個搜尋頁，後來改成圖庫：作品和每一集有自己的網址，整集台詞直接寫在頁面裡，貼連結會帶出那一集的圖，搜尋引擎也讀得到。台詞是從畫面上的字幕讀出來的：先逐幀找出每一句出現和消失的時間，再辨識文字。縮圖事先切好，伺服器只送檔案；原圖和 GIF 有人要才用 ffmpeg 現切。另有一組不用金鑰的 API，按來源位址限流。跑在一台 2 核 3 GB 的 VM 上，壓測到每秒 80 頁、400 次搜尋沒有出錯。一人開發、AI 輔助。',
    metrics: ['Next.js', 'SQLite', 'ffmpeg', 'Docker'],
    link: 'https://gsc.alaner652.com',
    preview: '/shots/works/girls-band-shot/cover.jpg',
    gallery: [1, 2, 3, 4].map((n) => `/shots/works/girls-band-shot/more-${n}.jpg`),
  },
  {
    status: '運作中',
    tone: 'live',
    category: '工具',
    slug: 'homelab',
    title: 'Homelab',
    result: '家裡的路由器和一台 Proxmox 主機：一句一幀就跑在上面，對外只走 Cloudflare Tunnel。',
    description:
      '退役的迷你電腦裝 OpenWrt 當路由器，一台主機用 Proxmox 開虛擬機，一句一幀、Home Assistant 和監控都跑在上面。DNS 由 AdGuard 接管，Uptime Kuma 監看服務並把告警送到 Discord，每天自動備份、巡檢一次。網站對外只走 Cloudflare Tunnel，自己從外面進來走 Tailscale。設備和每一次變更都記在一份清冊裡。',
    metrics: ['Proxmox', 'OpenWrt', 'Docker', 'Cloudflare Tunnel', 'Tailscale'],
  },
  {
    status: '可遊玩的原型',
    tone: 'live',
    category: '遊戲',
    slug: 'soullike',
    title: 'soullike',
    result: '一場打得完的魂系頭目戰：連段、格擋、處決，還有會讀你動作的敵人。',
    description:
      'Roblox 上的魂系動作遊戲，目標是盡可能重現魂系的戰鬥手感，花了很多時間研究每一代的特色和數值。五段連段、重擊、格擋、翻滾無敵幀、背刺與處決；敵人有架勢條，打穿會破防。攻擊判定的時機從動畫的 keyframe marker 推出來，不手寫。敵人靠視野、聽覺、視線三件事發現你，還會延遲揮擊打亂節奏。玩家和敵人共用一套資料驅動的狀態機，傷害、無敵與超甲窗口全部由伺服器計算。離完美重現還有一大段路：有些動作甚至還沒有對應的動畫可以做。一人開發、AI 輔助。',
    metrics: ['Luau', 'Roblox Studio', 'Rojo'],
    link: 'https://www.roblox.com/games/87345305308537/soullike',
    preview: '/shots/works/soullike/cover.jpg',
    gallery: [1, 2, 3, 4].map((n) => `/shots/works/soullike/more-${n}.jpg`),
  },
  {
    slug: 'alaner652-portfolio',
    status: '運作中',
    tone: 'live',
    category: 'Web',
    title: 'alaner652.com',
    result: '你正在看的這個網站：設計稿先畫完，再照稿一頁一頁做出來。',
    description:
      '這個網站本身。Next.js App Router、Tailwind CSS v4，文章用 MDX 寫；設計稿先在畫布上定案（暗色、少卡片、每頁一個版面主軸），再照稿實作。作品、經歷、技能全部只有一份資料，首頁、關於、履歷都從同一處讀。',
    metrics: ['Next.js', 'Tailwind CSS', 'MDX'],
    link: 'https://github.com/alaner652/alaner652-portfolio-2026',
    demo: 'https://alaner652.com',
    preview: '/shots/works/alaner652-portfolio/cover.jpg',
    gallery: [1, 2, 3, 4, 5].map((n) => `/shots/works/alaner652-portfolio/more-${n}.jpg`),
  },
  {
    status: '已暫停',
    tone: 'idle',
    category: 'AI',
    slug: 'agora-ai',
    title: 'Agora-AI',
    result: '把沒有文件的校務系統接上對話：直接問「我這週有什麼課」。',
    description:
      '把沒有文件的校務 API 逆向出來，包成 agent 工具。課表、缺曠、成績、假單在同一個畫面，旁邊的助理可以直接問「我這週有什麼課」；會改動資料的操作一定先確認才執行。部署在校方提供的 VM 上。目前凍結，不再加功能；同一個想法後來用 TPCU MCP 重做了一次。',
    metrics: ['FastAPI', 'Next.js', 'Docker'],
    link: 'https://github.com/alaner652/Agora-AI',
    preview: '/shots/works/agora-ai/cover.jpg',
    gallery: ['/shots/works/agora-ai/more-1.jpg'],
  },
  {
    status: '已暫停',
    tone: 'idle',
    category: 'Web',
    slug: 'order',
    title: '早餐店點餐系統',
    result: '客人掃碼用 LINE 點餐，店主的 LINE 馬上收到訂單。',
    description:
      '客人掃桌上的 QR Code、用 LINE 登入就能點餐：選品項和配料、內用或外帶。下單後店主的 LINE 馬上收到訂單，在後台按接單、製作中、可取餐，客人的畫面跟著變。訂單用狀態機管、SSE 同步進度，並存下品名和價格的快照，之後改菜單不會動到歷史訂單。還在等一間願意試用的店。',
    metrics: ['Next.js', 'SQLite', 'Drizzle ORM', 'LINE Messaging API'],
    link: 'https://github.com/alaner652/order',
    preview: '/shots/works/order/cover.jpg',
    gallery: ['/shots/works/order/more-1.jpg'],
  },
  {
    status: '接案作品',
    tone: 'idle',
    category: '遊戲',
    slug: 'cooking-game',
    title: 'Cooking Game',
    result: '接案時期替客戶做的料理遊戲，留下來的是當時的展示影片。',
    description:
      '接案期間在 Roblox 上開發的料理主題遊戲，用 Luau 實作遊戲系統與互動邏輯。影片是當時的展示。',
    metrics: ['Luau', 'Roblox Studio'],
    link: 'https://youtu.be/gYcwkoDgL_g',
    preview: '/shots/works/cooking-game/cover.jpg',
  },
  {
    status: '已下線',
    tone: 'idle',
    category: 'AI',
    slug: 'foodie-ai',
    title: 'Foodie AI',
    result: '架構撐不住、後端掛了，但學到「跑得起來」和「撐得住」是兩件事。',
    description:
      '用一句話說想吃什麼，它依你的位置找附近的餐廳，再由模型挑出幾間並說明理由。想法我現在還是覺得可以，但架構撐不住，後端早就掛了，依賴的模型和 API 也都過期。第一次搞懂「跑得起來」和「撐得住」是兩件事。',
    link: 'https://github.com/alaner652/FoodieAI',
    demo: 'https://www.youtube.com/watch?v=780-adKzw94',
    preview: '/shots/works/foodie-ai/cover.jpg',
  },
  {
    status: '已停用',
    tone: 'idle',
    category: '工具',
    slug: 'easy-tpcu',
    title: 'Easy TPCU',
    result: '每天自動登入校務系統抓缺勤，畫成圖推到 Discord。',
    description:
      '自動登入校務系統，查指定日期區間的缺曠和請假，解析回傳的表格，畫成統計圖和節次表，連同摘要推到 Discord。分析校務系統的副產品，後來變成 Agora-AI 的起點。',
    link: 'https://github.com/alaner652/easy-tpcu',
    preview: '/shots/works/easy-tpcu/cover.png',
    card: true,
  },
  {
    status: '已停用',
    tone: 'idle',
    category: '工具',
    slug: 'ave-mujica-bot',
    title: 'Ave Mujica Bot',
    result: '第一個真的有人在用的東西。',
    description:
      'OCR 逐幀把字幕轉成 JSON 索引，串 Discord Bot 查截圖。第一個真的有人在用的東西，現在由一句一幀接手。',
    link: 'https://www.youtube.com/watch?v=2rXTrJ6X4a8',
    preview: '/shots/works/ave-mujica-bot/cover.jpg',
  },
]

export const JOURNEY: JourneyEntry[] = [
  {
    period: '2019 — 2020',
    track: '遊戲',
    title: '第一次打開 Roblox',
    milestone: true,
    detail:
      '先是玩。後來發現遊戲是可以自己做的，也是從這裡開始查英文教學、看 YouTube。2020 年上學期在體育班，下學期轉學。那陣子很迷 Roblox，大部分時間都泡在裡面。',
  },
  {
    period: '2021',
    track: '遊戲',
    title: '開始做遊戲、寫程式',
    detail:
      '從 Roblox Studio 和 Lua 開始，從改地圖到搞懂函數、事件、物件，第一次自己把遊戲做出來。',
  },
  {
    period: '2022 — 2024',
    track: '接案',
    title: '從 Robux 到正式接案',
    milestone: true,
    detail:
      '2022 年開始接案，一開始收 Robux，也做過不收錢的合作。後來和幾個各地的開發者固定合作做遊戲，全英文溝通，負責技能系統、打擊感和 FPS 框架；2024 年起正式收費。2023 年也開始接觸前端、網頁這些遊戲以外的領域。',
  },
  {
    period: '2024',
    track: '遊戲',
    title: '加入 CubexStudios',
    detail:
      '開始和 CubexStudios 合作寫遊戲腳本，後來成為首席腳本師。2026 年起一起打造工作室自己的遊戲。',
  },
  {
    period: '2024',
    track: '社群',
    title: '走出去看別人怎麼做',
    detail: '開始參加不同領域的社群。暑假以開發者身分去 Flutter Meetup，現場最年輕的是我。',
  },
  {
    period: '2025',
    track: '資安',
    title: '沉澱，資安長出來',
    milestone: true,
    detail: '少跑外面，一個人專研更多東西，資安是這一年長出來的。也開始投實習。',
  },
  {
    period: '2026',
    track: '系統',
    title: '替學校做系統',
    milestone: true,
    detail:
      '4 到 6 月在校務系統找到漏洞，透過 HITCON ZeroDay 通報，之後被電算中心找進去，在授權範圍內做資安和內部自動化。接著替學校做了兩套系統：電腦教室借用系統 LabSlot 已在校內上線；線上學習平台 Testa LMS 已部署到學校的 VM。第一次做的東西是一個組織每天要用的，要想的變成帳號、權限、備份和交接。',
  },
  {
    period: '2026 —',
    track: '現在',
    title: '還沒開始的一年',
    milestone: true,
    detail:
      '電算中心的工作還在做。遊戲這邊不再只寫腳本：和 CubexStudios 做工作室自己的遊戲，也自己發行了 Build The Cat Gunner，企劃、UI、數值平衡、投廣告、上線後看數據都自己來。打工、創業、自學繼續並行。',
    current: true,
  },
]

/** 紀錄：可以查證的漏洞通報與獲獎，新的在上面。href 是外部連結或站內路徑。 */
export const RECORDS: RecordEntry[] = [
  {
    date: '2026.11',
    kind: '獲獎',
    title: '2026 臺北城市通微服務大黑客松佳作',
    detail: '城市通安心助手，五人團隊；我負責提案發想、agent 設計和工具串接。',
    href: '/projects/taipei-codefest',
  },
  {
    date: '2026.04',
    kind: '漏洞通報',
    title: 'ZD-2026-00351 校務系統 IDOR',
    detail: '可以越權讀取其他學生的個資，透過 HITCON ZeroDay 負責任揭露。',
    href: 'https://zeroday.hitcon.org/vulnerability/ZD-2026-00351',
  },
  {
    date: '2026.04',
    kind: '漏洞通報',
    title: 'ZD-2026-00341 校務系統登入頁 Reflected XSS',
    detail: '登入失敗的錯誤訊息直接回顯帳號欄位，沒有做 HTML escaping。',
    href: 'https://zeroday.hitcon.org/vulnerability/ZD-2026-00341',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    period: '2023 — 2028（預計）',
    school: '台北城市科技大學',
    program: '資訊工程科 五專部',
    note: '目前四年級。同時在準備 116 特殊選才。',
  },
]

export const RIDING_PHOTOS: Photo[] = [
  { src: '/riding/01.jpg', width: 1086, height: 724, alt: '山路彎道上的追焦照，背景是綠色山坡' },
  { src: '/riding/02.jpg', width: 1086, height: 724, alt: '沿著護欄壓彎的追焦照' },
  { src: '/riding/03.jpg', width: 1086, height: 724, alt: '高架橋下經過三角錐的追焦照' },
  { src: '/riding/04.jpg', width: 725, height: 1086, alt: '彎道標誌前的直式追焦照' },
  { src: '/riding/05.jpg', width: 1086, height: 724, alt: '正面迎來的追焦照' },
]

export const SKILLS: SkillGroup[] = [
  {
    label: '語言',
    items: ['Python', 'TypeScript', 'JavaScript', 'Lua', 'Luau', 'C', 'C++', 'C#', 'Java', 'Go'],
  },
  {
    label: '遊戲開發',
    items: [
      'Roblox Studio',
      'Rojo',
      'Wally',
      'Lune',
      'luau-lsp',
      'StyLua',
      'Charm',
      'Unity',
      'Godot',
    ],
  },
  {
    label: '後端與服務',
    items: [
      'Spring Boot',
      'FastAPI',
      'Next.js API Routes',
      'Drizzle ORM',
      'PostgreSQL',
      'SQLite',
      'MongoDB',
      'Supabase',
      'Appwrite',
    ],
  },
  {
    label: '前端',
    items: ['Next.js', 'React', 'Vue', 'Tailwind CSS'],
  },
  {
    label: '基礎設施',
    items: ['Docker', 'Linux', 'OpenWrt', 'Cloudflare Tunnel', 'Proxmox', 'Tailscale'],
  },
  {
    label: '工具與 AI',
    items: [
      'Git',
      'Burp Suite',
      'Claude Code',
      'MCP',
      'Gemini API',
      'LINE Messaging API',
      'Vitest',
      'ffmpeg',
    ],
  },
]
