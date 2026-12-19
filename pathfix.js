(function(){
  // Next.js hydration 会把相对路径改写成根绝对路径（/xxx），
  // 在 file:// 本地打开或子目录部署时指向错误位置，导致图片/视频/链接失效。
  // 这里把它们统一改回相对路径。

  // 内部页面：/talent -> talent.html
  var PAGES = {talent:1, brands:1, managers:1, commerce:1, terms:1, privacy:1, index:1};

  function fixMedia(root){
    var SEL = 'img[src],video[src],video[poster],source[src]';
    var nodes = (root && root.querySelectorAll) ? root.querySelectorAll(SEL) : [];
    if (root && root.matches && root.matches(SEL)) nodes = [root];
    for (var i=0;i<nodes.length;i++){
      var el = nodes[i];
      ['src','poster'].forEach(function(attr){
        var v = el.getAttribute(attr);
        if (v && v.charAt(0)==='/' && v.charAt(1)!=='/'){
          el.setAttribute(attr, v.slice(1));
        }
      });
    }
  }

  function fixLinks(root){
    var nodes = (root && root.querySelectorAll) ? root.querySelectorAll('a[href]') : [];
    if (root && root.matches && root.matches('a[href]')) nodes = [root];
    for (var i=0;i<nodes.length;i++){
      var a = nodes[i];
      var v = a.getAttribute('href');
      if (!v || v.charAt(0)!=='/' || v.charAt(1)==='/') continue;
      var name = v.slice(1).split(/[?#]/)[0];
      // 根路径首页
      if (name === '' ) { a.setAttribute('href','index.html'); continue; }
      if (PAGES[name]) { a.setAttribute('href', name + '.html'); }
    }
  }

  // 页脚白色 GRAIL logo（来自 RSC 数据，hydration 后渲染）替换为新 CHIEFTIAN logo
  // 注意：不能删除/替换 React 管理的 SVG 节点（会触发 removeChild 报错），
  // 只把它隐藏并在旁边插入新 logo 图片。
  function fixFooterLogo(){
    var svgs = document.querySelectorAll('svg[viewBox="0 0 400 96"]');
    for (var i=0;i<svgs.length;i++){
      var svg = svgs[i];
      if (svg.getAttribute('data-logo-done') === '1') continue;
      svg.setAttribute('data-logo-done','1');
      svg.style.display = 'none';
      var img = document.createElement('img');
      img.src = 'chieftain-logo-dark.png';
      img.alt = 'CHIEFTIAN';
      img.setAttribute('data-logo-replacement','1');
      img.style.cssText = 'height:150px;width:auto;object-fit:contain;';
      if (svg.parentNode) svg.parentNode.insertBefore(img, svg.nextSibling);
    }
  }

  // "查看职位 / Explore jobs" 按钮绑定到本站职位页
  function fixJobsLink(root){
    var links = (root && root.querySelectorAll) ? root.querySelectorAll('a[href]') : [];
    for (var i=0;i<links.length;i++){
      var a = links[i];
      var v = a.getAttribute('href') || '';
      if (/teamtailor\.com/.test(v)){
        a.setAttribute('href','jobs.html');
        a.removeAttribute('target');
      }
    }
  }

  // Next.js RSC 里自带的 /icon?xxx 图标 hydration 后会渲染成 <link rel=icon>，
  // 与我方 favicon 冲突，浏览器可能选它导致显示默认灰球。统一改成本站图标。
  function fixFavicon(){
    var links = document.querySelectorAll('link[rel~="icon"]');
    for (var i=0;i<links.length;i++){
      var l = links[i];
      var h = l.getAttribute('href') || '';
      if (h.charAt(0)==='/' || /\/icon\?/.test(h)){
        l.setAttribute('href','site-icon-2026.ico');
        l.setAttribute('type','image/x-icon');
        l.setAttribute('sizes','any');
      }
    }
  }

  // 版权信息：把 CHIEFTIAN 的公司名替换为法定名称
  var COPYRIGHT_NEW = '© 2026 酋长（青岛）国际贸易有限公司. All Rights Reserved.';
  function fixCopyright(){
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())){
      var t = node.nodeValue;
      if (!t || (t.indexOf('2026 CHIEFTIAN') < 0 && t.indexOf('2024 CHIEFTIAN') < 0)) continue;
      if (t.indexOf('All Rights Reserved') >= 0){
        node.nodeValue = COPYRIGHT_NEW;
      } else {
        node.nodeValue = '© 2026 酋长（青岛）国际贸易有限公司';
      }
    }
  }

  function fix(root){ fixMedia(root); fixLinks(root); fixJobsLink(root); }
  function run(){ fix(document); fixFooterLogo(); fixFavicon(); fixCopyright(); }

  // Next.js 的 <Link> 会拦截点击走内部路由 /xxx（file:// 下会 404）。
  // 在捕获阶段接管站内链接点击，直接用相对文件地址跳转，绕过客户端路由。
  function onClick(e){
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target;
    while (a && a.tagName !== 'A') a = a.parentNode;
    if (!a || !a.getAttribute) return;
    var href = a.getAttribute('href');
    if (!href || !/\.html(?:[?#]|$)/.test(href)) return;
    if (a.target && a.target !== '_self') return;
    e.preventDefault();
    e.stopPropagation();
    window.location.href = href;
  }
  document.addEventListener('click', onClick, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  window.addEventListener('load', run);

  // hydration 异步，监听 DOM 变动持续修正（含 href 被 React 重设的情况）
  try{
    var mo = new MutationObserver(function(muts){
      for (var m=0;m<muts.length;m++){
        var added = m.addedNodes;
        if (added && added.length){
          for (var j=0;j<added.length;j++){
            if (added[j].nodeType===1) fix(added[j]);
          }
        }
        if (m.type==='attributes' && m.target && m.target.nodeType===1){ fix(m.target); fixFavicon(); }
      }
      fixFavicon();
      fixCopyright();
    });
    mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','poster','href']});
  }catch(e){}

  // 兜底：多时间点修正
  [50,200,600,1500,3000,5000].forEach(function(t){ setTimeout(run,t); });
})();
