(function(){
  'use strict';
  // 把照片墙区域整体替换为内容卡片（数据/服务），不是隐藏几张照片。
  // 只隐藏 React 管理的容器，新卡片作为独立 DOM 插入，避免 hydration/removeChild 报错。
  var PAGE = (location.pathname.split('/').pop() || '').split('?')[0];

  function ready(fn){
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  // 卡片样式（跟随深色主题）
  var CARD = 'background:rgba(255,255,255,.045);border:none;' +
             'border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:12px;min-height:130px;';
  var ICON = 'width:26px;height:26px;color:#00d4ff;flex:none;';
  var TITLE = 'color:#fff;font-size:16px;font-weight:500;line-height:1.4;';
  var DESC = 'color:#9ca3af;font-size:13px;line-height:1.6;';
  var NUM = 'color:#00d4ff;font-size:32px;font-weight:600;line-height:1;';

  function icon(d){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
           'stroke-linecap="round" stroke-linejoin="round" style="' + ICON + '">' + d + '</svg>';
  }

  function makeCard(o){
    var d = document.createElement('div');
    d.setAttribute('data-trim-card','1');
    d.style.cssText = CARD;
    d.innerHTML = (o.num ? '<div style="' + NUM + '" data-i18n-text="' + o.num + '">' + o.num + '</div>' : '') +
                  (o.icon ? icon(o.icon) : '') +
                  '<div style="' + TITLE + '" data-i18n-text="' + o.t + '">' + o.t + '</div>' +
                  '<div style="' + DESC + '" data-i18n-text="' + o.d + '">' + o.d + '</div>';
    return d;
  }

  // 找到图片墙容器：从 img 向上找到满足条件的祖先
  function findZone(img, matcher){
    var el = img;
    for (var k=0;k<6 && el;k++){
      if (matcher(el)) return el;
      el = el.parentElement;
    }
    return null;
  }

  // 把某个区域整体替换为卡片：隐藏容器，并在其父节点内、容器前面插入卡片网格
  function replaceZone(zone, cards, cols, label){
    if (!zone || !zone.parentNode) return false;
    if (zone.getAttribute('data-trim-zone') === '1') return true;
    zone.setAttribute('data-trim-zone','1');
    zone.style.display = 'none';

    var grid = document.createElement('div');
    grid.setAttribute('data-trim-grid','1');
    grid.setAttribute('data-trim-label', label || '');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:16px;' +
                         'padding:16px 0 40px;';
    cards.forEach(function(c){ grid.appendChild(makeCard(c)); });
    zone.parentNode.insertBefore(grid, zone);
    return true;
  }

  function run(){
    if (PAGE === 'talent.html'){
      // 顶部 hero 照片墙（5张）整体替换为达人成果数据卡
      var heroImg = document.querySelector('img[src*="talent-hero-"]');
      var heroZone = findZone(heroImg, function(el){
        return el.tagName === 'DIV' && /(^|\s)overflow-x-scroll(\s|$)/.test(el.className) &&
               /no-scrollbar/.test(el.className);
      });
      replaceZone(heroZone, [
        {num:'70,000+', t:'Brand collaborations', d:'Deals secured for our roster, from first sponsorship to six figures.'},
        {num:'5,500+', t:'Global brands', d:'Partners across every major category, ready to work with you.'},
        {num:'$250M+', t:'Creator earnings', d:'Generated for the talent we represent across the platform.'},
        {num:'48hrs', t:'Fast payouts', d:'Get paid quickly and reliably, every single month.'}
      ], 4, 'talent-hero');

      // 底部社交照片墙（5张）整体替换为达人福利卡
      var socialImg = document.querySelector('img[src*="social-grid-"]');
      var socialZone = findZone(socialImg, function(el){
        return el.tagName === 'DIV' && /overflow-x-scroll/.test(el.className) && /mb-72/.test(el.className);
      });
      replaceZone(socialZone, [
        {t:'Exclusive samples', d:'Get early access to products from 5,500+ brands before they launch.',
         icon:'<path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7"/><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/>'},
        {t:'Higher commissions', d:'Industry-leading rates that reward the audience you have built.',
         icon:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9h6M9 15h6"/>'},
        {t:'Event invitations', d:'VIP access to brand launches, creator meetups and industry events.',
         icon:'<path d="M4 10h16v10H4z"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/>'},
        {t:'Paid within 48hrs', d:'Skip long payment terms and get paid fast with flexible financing.',
         icon:'<path d="M12 2v20M17 6H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7"/>'}
      ], 4, 'talent-social');

      // 案例区封面换成主页同款图片（home-hero-1~5）
      var homeImgs = ['home-hero-1-poster.jpg','home-hero-2-poster.jpg','home-hero-3-poster.jpg',
                      'home-hero-4-poster.jpg','home-hero-5-poster.jpg','home-hero-6-poster.jpg'];
      var caseVideos = document.querySelectorAll('video[poster*="case-studies/talent-"]');
      for (var ci=0;ci<caseVideos.length;ci++){
        caseVideos[ci].setAttribute('poster', homeImgs[ci % homeImgs.length]);
      }

    } else if (PAGE === 'commerce.html'){
      // 达人照片墙（5张）整体替换为带货数据卡
      var tImg = document.querySelector('img[src*="trending-talent/"]');
      var tZone = findZone(tImg, function(el){
        return el.tagName === 'DIV' && /(^|\s)swiper(\s|$)/.test(el.className);
      });
      if (tZone){
        replaceZone(tZone, [
          {num:'3.5B+', t:'Monthly views', d:'Eyeballs our creator network reaches every month.'},
          {num:'70k+', t:'Brand collabs', d:'Campaigns secured for our roster of sellers.'},
          {num:'$224k', t:'Single-video GMV', d:'Top performer sales on a single TikTok Shop video.'},
          {num:'2,400+', t:'Active creators', d:'Selling and scaling on TikTok Shop right now.'}
        ], 4, 'commerce-talent');
      }

    } else if (PAGE === 'brands.html'){
      // 视频改为静态图片：在每个 video 位置插入对应 poster 图片
      var vids = document.querySelectorAll('video[src*="brands-hero-"]');
      for (var vi=0; vi<vids.length; vi++){
        var v = vids[vi];
        if (v.getAttribute('data-video-replaced') === '1') continue;
        v.setAttribute('data-video-replaced','1');
        var poster = v.getAttribute('poster') || '';
        if (!poster) continue;
        var im = document.createElement('img');
        im.src = poster;
        im.alt = '';
        im.setAttribute('data-video-image','1');
        im.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
        // 插到 video 前面，video 由 CSS 隐藏
        if (v.parentNode) v.parentNode.insertBefore(im, v);
      }

    } else if (PAGE === 'managers.html'){
      // 团队照片墙（7张，桌面+移动两套）整体替换为团队支持卡
      var teamImgs = document.querySelectorAll('img[src*="team/"][src$="-square.jpg"]');
      var zones = [];
      for (var i=0;i<teamImgs.length;i++){
        var z = findZone(teamImgs[i], function(el){
          return el.tagName === 'DIV' && /(^|\s)swiper(\s|$)/.test(el.className);
        });
        if (z && zones.indexOf(z) === -1) zones.push(z);
      }
      if (zones.length){
        // 去掉外围 section 的渐变背景框（去掉"边框"感）
        // 用户指定：lg:bg-blue-100 py-40 lg:py-112 lg:mb-112
        var allEls = document.querySelectorAll('section,div');
        for (var a=0;a<allEls.length;a++){
          var el = allEls[a];
          var cn = (typeof el.className === 'string') ? el.className : '';
          if (/py-40/.test(cn) && /py-112/.test(cn) && /bg-blue-100/.test(cn)){
            el.style.setProperty('background','transparent','important');
            el.style.setProperty('background-image','none','important');
            el.style.setProperty('box-shadow','none','important');
            el.style.setProperty('border','none','important');
          }
        }
        // 第一套区域替换为卡片，其余同类型区域直接隐藏
        replaceZone(zones[0], [
          {t:'Mentorship', d:'One-on-one guidance from managers who have scaled real rosters.',
           icon:'<path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="M5 10v5c0 2 3 4 7 4s7-2 7-4v-5"/>'},
          {t:'Operations handled', d:'Invoices, deal tracking and admin taken care of for you.',
           icon:'<path d="M4 7h16M4 12h16M4 17h10"/>'},
          {t:'Legal support', d:'Contract review and compliance covered by a dedicated team.',
           icon:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/>'},
          {t:'Growth strategy', d:'Data-driven plans to help you sign and scale top talent.',
           icon:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>'}
        ], 4, 'managers-team');
        for (var j=1;j<zones.length;j++){ zones[j].style.display='none'; zones[j].setAttribute('data-trim-zone','1'); }
      }
    }
  }

  ready(function(){
    setTimeout(run, 900);
    setTimeout(run, 2000);
  });
})();
