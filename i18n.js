/* CHIEFTIAN — 轻量中英文切换 */
(function(){
  'use strict';
  var KEY = 'chieftian_lang';

  // 英文原文 -> 中文译文
  var DICT = {
    // 导航 / 通用
    'Talent':'达人', 'Brands':'品牌', 'Managers':'经纪', 'Commerce':'电商', 'Connect':'联系我们',
    'Open main menu':'打开菜单', 'Read more':'了解更多', 'Read less':'收起', 'View More':'查看更多', 'See more':'更多',
    'Above and beyond':'超越期待',
    'We\'ve helped creators launch brands, cut records and start TV careers. CHIEFTIAN kicks doors open so you can hit the long game.':
      '我们帮达人创立品牌、发行唱片、开启荧幕生涯。CHIEFTIAN 踢开门，让你赢在长远。',
    'Admin taken care of':'行政事务全包',
    'The team at CHIEFTIAN spans finance, legal, and operations. It’s a full time team dedicated to optimizing your role as a manager. It’s way too easy to get dragged down creating invoices, keeping track of deals, or questioning a legal document you’re not familiar with. Between our ops and mentorship team you’ll have access to the full suite of services.':
      'CHIEFTIAN 的团队覆盖财务、法务与运营，是一支全职团队，专注优化你作为经纪人的工作。开发票、跟合作、核对不熟悉的法律文件，这些琐事太容易拖垮你。我们的运营与导师团队会为你提供全套服务。',
    'Get in touch':'联系我们', 'Contact':'联系', 'Privacy':'隐私', 'Terms':'条款', 'Explore jobs':'查看职位',
    'Join our team':'加入我们', 'Work with Us':'合作', 'Become a manager':'成为经纪人',
    'Request case studies':'索取案例', 'Request case studies below':'在下方索取案例资料',
    'Subscribe':'订阅', 'Submit':'提交', 'General':'综合', 'Other':'其他', 'Brand':'品牌', 'Creator':'达人',
    'Manager':'经纪', 'Application type':'申请类型', 'Full name':'姓名', 'Email':'邮箱',
    'Your browser does not support the video tag.':'您的浏览器不支持视频播放。',
    // 首页
    'Where Creators Rise & Get Paid':'让达人崛起，让努力变现',
    'Our mission':'我们的使命', 'Getting Paid':'快速结算', 'A team you can trust':'值得信赖的团队',
    'Case Studies':'合作案例', 'Selected Partners':'精选合作伙伴',
    'CHIEFTIAN turns your content into a real career. We\'re the crew behind the scenes - handling the deals, the gear and the growth so you can stay on camera.':
      'CHIEFTIAN 把你的内容变成真正的事业。我们在幕后打理商务、资源与成长，让你专注镜头前。',
    'With a 200+ strong crew across the globe, CHIEFTIAN has the contacts and the know-how to take your channel to the next level.':
      '我们在全球拥有 200 多人的团队，拥有丰富人脉与经验，助你的频道更上一层楼。',
    'We\'ve locked in over 70,000 brand collabs for our roster - from first sponsorship to six-figure campaigns.':
      '我们为旗下达人拿下超过 7 万次品牌合作——从首次赞助到六位数的大项目。',
    'Thousands of campaigns delivered, on time every time. Get straight to a roster of creators who know how to convert.':
      '数千场活动准时交付。直接对接一支懂转化的达人队伍。',
    'Thousands of creators, every niche and every platform - we can scale your campaign across whatever channel matters.':
      '数千名达人，覆盖各类垂直领域与平台——我们可以在任何重要渠道放大你的 campaign。',
    'Trusted by over 5500 global brands':'获 5500+ 全球品牌信赖',
    'A fresh-face campaign that took over the feed':'刷屏全网的清新美妆 campaign',
    'Glow-up collab that lit up the For You page':'点亮推荐页的焕新联名',
    'A streaming drop fans couldn\'t scroll past':'让粉丝停不下滑动的影视联名',
    'Sweet content, seriously viral results':'甜蜜内容，真实爆款',
    'The beauty drop that broke the algorithm':'打破算法的美妆爆款',
    'Everyday fits, extraordinary reach':'日常穿搭，超凡曝光',
    'Discover How Top Brands Achieved Success with Our Talent':'看看头部品牌如何借我们的达人取得成功',
    'H&M':'H&M','Supergoop':'Supergoop','Hulu':'Hulu','Skims':'Skims','Glossier':'Glossier',
    // 达人页
    'We help creators go live, level up and earn more - every single month':
      '我们帮达人开播、进阶、赚得更多——每个月都是',
    'Trusted by thousands of brands':'获数千品牌信赖',
    'Solid partnerships. Fast, flexible payouts.':'靠谱合作，快速灵活的结算。',
    'Building a business':'打造事业',
    'CHIEFTIAN opens doors - launch your own brand, sign a record deal, or step in front of a TV camera.':
      'CHIEFTIAN 为你开门——创立个人品牌、签唱片约，或走上荧幕。',
    'CHIEFTIAN\'s 200+ crew works with thousands of brands to land the collabs everyone wants. No smoke and mirrors - just clear comms and real experience.':
      '我们 200 多人的团队与数千品牌合作，拿下人人想要的联名。没有套路，只有透明沟通与真实经验。',
    'We\'re obsessed with paying you fast. Commission hits your account the day the client settles, and early-pay financing is there when you need it sooner.':
      '我们执着于让你快拿钱。客户一付款，佣金当天到账；需要更早就用预付融资。',
    'We\'re always thinking one move ahead. Record deals, TV appearances, your own product line - with CHIEFTIAN there\'s no ceiling.':
      '我们永远先想一步。唱片约、电视出镜、自有产品线——在 CHIEFTIAN，没有上限。',
    'We\'ve helped creators launch brands, cut records and start TV careers. CHIEFTIAN kicks doors open so you can hit the long game.':
      '我们帮达人创立品牌、发行唱片、开启荧幕生涯。CHIEFTIAN 踢开门，让你赢在长远。',
    'Meet our trending talent':'认识我们的当红达人',
    'Hear it from our team':'听听团队怎么说',
    'Joining CHIEFTIAN changed everything. Doors that felt impossible two years ago are now my everyday - brand trips, huge campaigns, real freedom. Forever grateful.':
      '加入 CHIEFTIAN 改变了一切。两年前不敢想的机会如今已成日常——品牌之旅、超大项目、真正的自由。永远感激。',
    'I signed in March 2023 and doubled my income in six months. What started as a side hustle is now a full-time career, all thanks to my CHIEFTIAN manager.':
      '我 2023 年 3 月签约，半年收入翻倍。曾经的副业如今成了全职事业，全靠我的 CHIEFTIAN 经纪人。',
    'Signing with CHIEFTIAN flipped my life around. My manager\'s instincts are unreal - always fresh ideas, always new deals landing.':
      '签约 CHIEFTIAN 让我的生活天翻地覆。我经纪人的嗅觉太准了——总有新点子，新合作不断。',
    'How do I join CHIEFTIAN?':'如何加入 CHIEFTIAN？',
    'Drop your details in the form below - don\'t forget your social links and anything else that tells your story.':
      '在下方表单留下资料——别忘了社交账号链接和其他能讲好你故事的信息。',
    'Which brands do you work with?':'你们和哪些品牌合作？',
    'How many creators are on the roster?':'旗下有多少达人？',
    'Where does CHIEFTIAN operate?':'CHIEFTIAN 在哪里运营？',
    'What kind of growth can I expect?':'我能获得怎样的成长？',
    'Can you grow my career beyond social?':'你们能帮我拓展社交平台之外的职业吗？',
    'Are you a TikTok Shop creator?':'你是 TikTok Shop 达人吗？',
    'Not at all. Some of our managers are industry veterans; others started from zero. If you\'re ready to hustle and grow, you\'ll fit right in.':
      '完全不需要。我们的经纪人有些是行业老手，有些从零开始。只要你愿意拼、愿意成长，就能融入。',
    'Creator looking for management, brand planning a launch, or manager wanting in? We\'d love to hear from you.':
      '无论你是找经纪的达人、筹备投放的品牌，还是想加入的经纪人，我们都乐意聊聊。',
    // 品牌页
    'Find the creators who make your campaign actually trend':'找到能让你的 campaign 真正爆火的达人',
    'A roster with real range':'阵容多元的达人库',
    'Built to deliver':'以交付为本',
    'Contracts and payouts, handled':'合同与结算，交给我们',
    'Let us take care of creator contracts, payments and compliance while you focus on the big picture. Big reach or micro-niche, we\'ve paid out millions to creators worldwide and know how to hit the exact audience you want.':
      '达人合同、付款与合规交给我们，你专注大局。无论大范围还是超精准，我们已向全球达人支付数百万，懂得精准触达。',
    'From finding the face of your campaign to the final deliverable, CHIEFTIAN gets creator marketing. Genuinely the gold standard - can\'t recommend them enough.':
      '从选角到最终交付，CHIEFTIAN 真正懂达人营销。名副其实的行业标杆，强烈推荐。',
    'Our Global Reach':'我们的全球版图',
    '200+ person team across the globe':'遍布全球的 200+ 人团队',
    'Maximize your talent pool':'最大化你的达人池',
    'Trusted to deliver':'值得信赖的交付',
    'Payment and contracting handled':'付款与合同全包',
    // 电商页
    'Scale up your TikTok Shop <br class="hidden lg:block"/> with creators who actually sell':'用真正会卖货的达人，做大你的 TikTok Shop',
    'with creators who actually sell':'和真正会卖货的达人一起',
    'Scale up your TikTok Shop':'做大你的 TikTok Shop',
    'In good company with':'与我们同行',
    'Numbers that move':'会增长的数字',
    'Scale affiliates and paid media':'规模化联盟与付费投放',
    'We drive real GMV growth for brands on TikTok Shop':'为品牌在 TikTok Shop 带来真实的 GMV 增长',
    'Affiliate management':'联盟管理',
    'We build affiliate armies that drive sales and light up every platform':'我们打造能带货、能刷屏各平台的联盟大军',
    'UGC that feels native':'原生的 UGC 内容',
    'Our in-house studio makes content for some of the biggest names on social':'我们的内部工作室为社交平台头部品牌制作内容',
    'TikTok Shop Sales':'TikTok Shop 销售额',
    'Monthly Creator Videos':'每月达人视频',
    'Single Video Revenue':'单条视频收益',
    'CHIEFTIAN has been huge for our TikTok Shop growth - always one step ahead, always adapting. A sharp, flexible partner we\'d recommend to anyone.':
      'CHIEFTIAN 极大推动了我们 TikTok Shop 的增长——永远领先一步，灵活应变。值得推荐的利器型伙伴。',
    'CHIEFTIAN connected us with incredible creators and grew our affiliate community fast. Their talent are sharp sellers and some of our biggest viral moments came from this partnership. Easy 100% recommendation.':
      'CHIEFTIAN 帮我们对接了出色的达人，迅速壮大了联盟社群。他们的达人是销售高手，我们不少爆款都源自这次合作。百分百推荐。',
    'Confidence inside and out':'由内而外的自信',
    'Who doesn\'t like Crocs?':'谁会不喜欢 Crocs？',
    'Never have a bad hair day':'再也不会有糟糕的发型日',
    'The collab we didn\'t see coming':'意料之外的联名',
    'We sent the draft on next day delivery':'我们次日就交付了初稿',
    'Fashion':'时尚', 'Makeup & Beauty':'美妆', 'Food & Beverage':'食品饮料', 'Management for every need':'满足各类需求',
    // 经纪页
    'Skip the mailroom. CHIEFTIAN gives you the backing, the tools and the commission to run a serious management business.':
      '跳过繁杂流程。CHIEFTIAN 给你后盾、工具和佣金，助你把经纪事业做扎实。',
    'We back the most driven rising managers in the world - the ones with hustle and an eye for talent.':
      '我们支持全球最有冲劲的新锐经纪人——肯拼、有眼光。',
    'Tap the CHIEFTIAN network':'接入 CHIEFTIAN 网络',
    'Our network runs deep: 60,000+ deals across 3,000 brands, with 70+ of them booking us over 100 times. Marketers trust us - and we can open doors when you need an intro. Our community of 150 managers and staff is here to coach you as you build your roster and your book.':
      '我们人脉深厚：6 万余笔合作、3000 个品牌，其中 70 多家合作超百次。营销人信任我们，需要引荐时我们能开门。150 位经纪与员工的社群，随时辅导你建立名单与业务。',
    'Sign bigger creators':'签下更大的达人',
    'CHIEFTIAN represents some of the biggest names on social, and our reputation opens doors beyond our own roster. Here you\'ll get the support to sign top talent, keep them, and push them higher.':
      'CHIEFTIAN 旗下有社交平台头部达人，我们的口碑能打开名单之外的门。在这里你会获得支持，签约、留住并推高顶尖人才。',
    'Unlock exclusive resources':'解锁专属资源',
    'Credibility':'公信力',
    'Breaking in as a manager is tough. The CHIEFTIAN name gives you the credibility to land your first signings and deliver for them.':
      '做经纪人入行不易。CHIEFTIAN 的名号给你拿下首个签约并兑现承诺的底气。',
    'Brand network':'品牌网络',
    'The best brand deals are the foundation of a top manager. Our network puts them in your hands and fast-tracks your bookings.':
      '优质品牌合作是顶尖经纪人的根基。我们的网络把它们交到你手里，加速你的成交。',
    'An industry-leading commission structure means you get paid monthly on every deal you close.':
      '行业领先的佣金结构，让你每笔成交按月拿到回报。',
    'Our biggest asset is 150 managers who\'ve covered every niche and seen it all. They\'re in your corner whenever you need them.':
      '我们最大的财富是 150 位见过各领域、身经百战的经纪人。需要时他们永远站在你这边。',
    'The US is our biggest market, but CHIEFTIAN is global. We\'re on nearly every continent and book creators from 20+ countries every month.':
      '美国是最大市场，但 CHIEFTIAN 全球化布局。我们几乎遍布各大洲，每月为 20 多个国家的达人接单。',
    'Manage your workflow using CHIEFTIAN\'s inhouse tools and hand off the admin that comes with being a talent manager':
      '用 CHIEFTIAN 的内部工具管理流程，把经纪工作的琐事交给我们',
    'Hear it from our agent team':'听听经纪团队怎么说',
    'Some of the people you\'ll see working alongside you':'一些将与并肩工作的伙伴',
    '“65,000 brand deals and counting, it still doesn\'t get old.”':'“6.5 万笔品牌合作还在增加，依然让人兴奋。”',
    '“Behind every great talent is an even greater operations plan. I manage the managers, so the talent never misses”':'“每位优秀达人背后都有更出色的运营方案。我管理经纪人，让达人从不出错。”',
    '“Bringing creators\' dream collabs and passions to life — minus the email stress.”':'“把达人梦想的联名与热爱变为现实——还免去邮件烦恼。”',
    '“I strive to turn the creator economy into our creators\' economy.”':'“我努力让达人经济成为属于达人的经济。”',
    '“My passion is helping creators turn momentum into legacy.”':'“我的热情是帮达人把势头变成长久的事业。”',
    '“The dream is free. The hustle comes from the CHIEFTIAN managers”':'“梦想是免费的，拼搏来自 CHIEFTIAN 的经纪人们”',
    '“You focus on creating—I\'ll handle the rest. Helping creators build empires, one partnership at a time.”':'“你专注创作，其余交给我。一次合作，帮达人建立自己的帝国。”',
    // 表单 / 页脚
    'For more information, please contact':'如需更多信息，请联系',
    'hello@chieftian.gg':'hello@chieftian.gg',
    '© 2026 CHIEFTIAN. All Rights Reserved.':'© 2026 CHIEFTIAN。保留所有权利。',
    'Fill in the form below for an':'填写下方表单以',
    'opportunity to work together.':'获得合作机会。',
    'Fill in the form for an':'填写表单以',
    'Join the 7000 creators reading our newsletter with exclusive samples, higher commission rates, and event invites':
      '加入 7000 位达人的行列，订阅我们的资讯，获取专属样品、更高佣金与活动邀请',
    'Who do you represent?':'你代表哪一方？',
    'Do I need any experience?':'需要经验吗？',
    'How does payment work?':'付款如何运作？',
    'CHIEFTIAN\'s financing options allow creators to get paid within 48hrs and skip Net Payment Terms for an industry low fee of 5%':
      'CHIEFTIAN 的融资方案让达人 48 小时内收款，仅需 5% 的业内低费用即可跳过账期',
    'CHIEFTIAN Community':'CHIEFTIAN 社群',
    'CHIEFTIAN Plus':'CHIEFTIAN Plus',
    'Brands | CHIEFTIAN':'品牌 | CHIEFTIAN',
    'Talent | CHIEFTIAN':'达人 | CHIEFTIAN',
    'Commerce | CHIEFTIAN':'电商 | CHIEFTIAN',
    'Managers | CHIEFTIAN':'经纪 | CHIEFTIAN',
                // FAQ 长答案
    "CHIEFTIAN represents over 1000 creators across all content niches on Instagram, TikTok, YouTube and other platforms. Our focus is on where we can add value, whether it be access to paid brand deals, affiliate opportunities, or growing beyond social media. We're always looking for creators doing big things.":
      "CHIEFTIAN 涵盖 Instagram、TikTok、YouTube 等各领域超过 1000 位达人。我们专注于能创造价值的地方——付费品牌合作、联盟营销机会，或帮你突破社交媒体之外的成长。我们一直在寻找有大动作的达人。",
    // 剩余文案
    'Browse our open roles and take the next step in your career.':'浏览我们的招聘职位，开启职业新篇章。',
    'Working with the CHIEFTIAN crew has been brilliant - agents and talent alike, everyone delivers great content right on time':
      '与 CHIEFTIAN 团队合作非常棒——无论是经纪人还是达人，每个人都能准时交付优质内容。',
    'CHIEFTIAN has always been a great partner for all creator campaigns, always super innovative with which creators they have':
      'CHIEFTIAN 一直是各类达人营销活动的绝佳伙伴，在达人选择上总是充满新意。',
// 全站剩余未翻译文案
    'Managed service':'托管服务',
    'Scaling your TikTok Shop':'扩大你的 TikTok Shop',
    "Access to the best brand deals is the cornerstone of becoming a top manager. CHIEFTIAN's brand network accelerates you and your ability to book creators on brand deals.":
      '拿到优质品牌合作是成为顶尖经纪人的基石。CHIEFTIAN 的品牌网络会加速你为达人拿下品牌合作的能力。',
    'Commission Structure':'佣金结构',
    'Your home away from home':'你的第二个家',
    'The collab we didn’t see coming':'出其不意的合作',
    'Brand bookings':'品牌合作',
    'Brand clients':'品牌客户',
    'Where creators rise & get paid.':'让达人崛起，让努力变现。',
// 职位页
    'Careers at CHIEFTIAN':'加入 CHIEFTIAN',
    'Talent Manager':'达人经纪人',
    'Brand Partnerships Lead':'品牌合作负责人',
    'Creator Operations':'达人运营',
    'Social & Content Strategist':'社交内容策划',
    'Finance & Legal':'财务与法务',
    'TikTok Shop Specialist':'TikTok Shop 专员',
    'Full-time':'全职',
    'Remote · Creative':'远程 · 创意',
    'Remote · Partnerships':'远程 · 合作',
    'Remote · Operations':'远程 · 运营',
    'Remote · Commerce':'远程 · 电商',
    'Sign and grow top creators, and build long-term partnerships with the world\'s biggest brands.':'签约并扶持顶尖达人，与全球知名品牌建立长期合作。',
    'Own brand relationships from first brief to multi-campaign partnerships across our roster.':'负责品牌关系，从首次需求到覆盖我们达人的多轮营销合作。',
    'Keep creators paid, supported and unstuck — from contracts and invoices to day-to-day growth.':'保障达人收款、支持与顺畅运营——从合同发票到日常增长。',
    'Shape the stories, formats and ideas that grow audiences across every platform.':'打造在各平台增长受众的故事、形式与创意。',
    'Build the systems that keep our creators and managers paid, compliant and moving fast.':'搭建体系，保障达人与经纪人收款、合规并高效运转。',
    'Help creators launch, stream and scale their shops with hands-on platform expertise.':'以实操平台经验，帮助达人开店、直播并扩大规模。',
    'Dont see your role? Reach out anyway wed love to hear from you.':'没看到合适的职位？也欢迎联系，我们期待你的来信。',
    'Careers':'招聘',
// 照片墙替换为数据卡
    'Brand collaborations':'品牌合作',
    'Deals secured for our roster, from first sponsorship to six figures.':'为我们的达人拿下的合作，从首次赞助到六位数大单。',
    'Global brands':'全球品牌',
    'Partners across every major category, ready to work with you.':'覆盖各大品类，随时与你合作的伙伴。',
    'Creator earnings':'达人收入',
    'Generated for the talent we represent across the platform.':'为我们合作的达人创造的平台收入。',
    'Fast payouts':'快速到账',
    'Get paid quickly and reliably, every single month.':'每月快速、可靠地拿到报酬。',
    'Monthly views':'月度播放',
    'Eyeballs our creator network reaches every month.':'我们的达人网络每月触达的观看量。',
    'Brand collabs':'品牌合作',
    'Campaigns secured for our roster of sellers.':'为带货达人拿下的营销活动。',
    'Single-video GMV':'单条视频 GMV',
    'Top performer sales on a single TikTok Shop video.':'头部达人单条 TikTok Shop 视频的销售额。',
    'Active creators':'活跃达人',
    'Selling and scaling on TikTok Shop right now.':'正在 TikTok Shop 带货增长的达人。',
    'Mentorship':'导师指导',
    'One-on-one guidance from managers who have scaled real rosters.':'来自资深经纪人的一对一指导。',
    'Operations handled':'运营代办',
    'Invoices, deal tracking and admin taken care of for you.':'发票、合作跟进与行政事务一站式处理。',
    'Legal support':'法务支持',
    'Contract review and compliance covered by a dedicated team.':'专属团队负责合同审核与合规。',
    'Growth strategy':'增长策略',
    'Data-driven plans to help you sign and scale top talent.':'数据驱动的策略，助你签约并壮大顶尖达人。',
    // 精简照片后补充的图文卡片
    'Exclusive samples':'专属样品',
    'Get early access to products from 5,500+ brands before they launch.':'抢先体验 5500+ 品牌的新品，领先一步。',
    'Higher commissions':'更高佣金',
    'Industry-leading rates that reward the audience you have built.':'业内领先的分佣比例，回报你积累的粉丝。',
    'Event invitations':'活动邀请',
    'VIP access to brand launches, creator meetups and industry events.':'VIP 名额，参加品牌发布、达人聚会与行业活动。',
    'Paid within 48hrs':'48 小时到账',
    'Skip long payment terms and get paid fast with flexible financing.':'跳过漫长账期，灵活融资快速收款。',
    '01':'01','02':'02','03':'03','04':'04',
    'Create your account':'创建账号',
    'Sign up as a TikTok Shop creator in minutes.':'几分钟即可注册成为 TikTok Shop 达人。',
    'Match with brands':'匹配品牌',
    'Get paired with products that fit your niche.':'为你匹配契合你领域的产品。',
    'Go live & sell':'开播带货',
    'Stream, showcase and convert with dedicated support.':'专属支持，助你直播、展示、转化。',
    'Get paid fast':'快速收款',
    'Transparent commissions and reliable settlements.':'佣金透明，结算可靠。',
    // 标签页标题映射
    titleMap:{'CHIEFTIAN':'CHIEFTIAN','Talent':'达人','Brands':'品牌','Commerce':'电商','Managers':'经纪','Terms':'条款','Privacy':'隐私'},
    titleEn:{'达人':'Talent','品牌':'Brands','电商':'Commerce','经纪':'Managers','条款':'Terms','隐私':'Privacy'}
  };

  function current(){ try { return localStorage.getItem(KEY) || 'en'; } catch(e){ return 'en'; } }
  function save(v){ try { localStorage.setItem(KEY, v); } catch(e){} }

  var applying = false; // 防止修改文本再次触发 MutationObserver 造成死循环
  // 只修改文本节点自身的 nodeValue，绝不替换元素子节点（否则会破坏 React 管理的 DOM）
  function applyLang(lang){
    if (applying) return;
    applying = true;
    try {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      var n;
      while((n=walker.nextNode())){
        var p = n.parentElement;
        if (!p) continue;
        var tag = p.tagName.toLowerCase();
        if (tag==='script'||tag==='style'||tag==='noscript') continue;
        if (n.__i18nOrig !== undefined){
          var orig = n.__i18nOrig;
          var zhVal = DICT[orig];
          var expected = (lang==='zh' && zhVal) ? zhVal : orig;
          // React 可能已把文本改成新值（如 Read more -> Read less），此时更新记录
          if (n.nodeValue !== expected && n.nodeValue !== orig && n.nodeValue !== zhVal){
            orig = n.nodeValue.trim();
            n.__i18nOrig = orig;
            zhVal = DICT[orig];
            expected = (lang==='zh' && zhVal) ? zhVal : orig;
          }
          if (n.nodeValue !== expected) n.nodeValue = expected;
        } else if (lang==='zh'){
          var t = n.nodeValue.trim();
          if (t && DICT[t]){
            n.__i18nOrig = t;
            n.nodeValue = DICT[t];
          }
        }
      }
      // 浏览器标签页标题：依据页面路径直接生成，避免与 Next.js 冲突造成累积
      var path = location.pathname.replace(/index\.html$/,'').replace(/\.html$/,'').replace(/\/$/,'');
      var pageKey = path.split('/').pop() || 'index';
      var titles = {
        index:   ['CHIEFTIAN','CHIEFTIAN'],
        talent:  ['Talent','达人'],
        brands:  ['Brands','品牌'],
        commerce:['Commerce','电商'],
        managers:['Managers','经纪'],
        terms:   ['Terms','条款'],
        privacy: ['Privacy','隐私']
      };
      var pair = titles[pageKey] || ['CHIEFTIAN','CHIEFTIAN'];
      document.title = pair[lang==='zh'?1:0] + (pageKey==='index'?'':' | CHIEFTIAN');
      document.documentElement.lang = (lang==='zh' ? 'zh-CN' : 'en');
      updateButtons(lang);
    } finally {
      applying = false;
    }
  }

  function updateButtons(lang){
    var bs = document.querySelectorAll('.lang-btn');
    for (var i=0;i<bs.length;i++){
      var b=bs[i];
      var target = b.getAttribute('data-lang');
      b.style.opacity = (target===lang) ? '1' : '.55';
      b.style.fontWeight = (target===lang) ? '700' : '400';
    }
  }

  function addSwitcher(){
    if (document.querySelector('.lang-switcher')) return;
    var header = document.querySelector('header .container > div.flex');
    if (!header) return;
    var wrap = document.createElement('div');
    wrap.className = 'lang-switcher';
    wrap.style.cssText = 'display:inline-flex;align-items:center;gap:4px;margin-left:12px;border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:3px 5px;';
    var en = document.createElement('button');
    en.className='lang-btn'; en.setAttribute('data-lang','en'); en.textContent='EN';
    var zh = document.createElement('button');
    zh.className='lang-btn'; zh.setAttribute('data-lang','zh'); zh.textContent='中文';
    [en,zh].forEach(function(b){
      b.style.cssText='border:0;background:transparent;color:#eef0f7;font-size:13px;cursor:pointer;padding:3px 8px;border-radius:999px;transition:opacity .2s;';
      b.addEventListener('click', function(){
        var l=b.getAttribute('data-lang'); save(l); applyLang(l);
      });
    });
    wrap.appendChild(en); wrap.appendChild(zh);
    // 插到 Connect 按钮之前
    var nav = header.querySelector('nav');
    if (nav) nav.insertBefore(wrap, nav.lastElementChild);
    else header.appendChild(wrap);
  }

  function boot(){
    addSwitcher();
    applyLang(current());
    // hydration 后重新扫描
    setTimeout(function(){ addSwitcher(); applyLang(current()); }, 300);
    setTimeout(function(){ addSwitcher(); applyLang(current()); }, 1200);
    try{
      var moPending = false;
      var mo = new MutationObserver(function(){
        if (moPending) return;
        moPending = true;
        setTimeout(function(){
          moPending = false;
          if (!document.querySelector('.lang-switcher')) addSwitcher();
          if (current()==='zh') applyLang('zh');
        }, 250);
      });
      mo.observe(document.body,{childList:true,subtree:true});
    }catch(e){}
  }

  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
