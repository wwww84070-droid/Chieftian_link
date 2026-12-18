(function(){
  'use strict';
  // 让页面上的提交按钮可点击；点击后不真正发送，只显示“提交完成”提示。
  var MSG = {
    zh: ['提交完成', '感谢您的联系，我们会尽快回复您。'],
    en: ['Submitted', 'Thank you for reaching out. We\'ll be in touch shortly.']
  };
  function lang(){ try { return localStorage.getItem('chieftian_lang') || 'en'; } catch(e){ return 'en'; } }

  function isOurForm(form){
    if (!form) return false;
    if (form.id === 'contact-form') return true;
    // 订阅 / 索取案例 的小表单：含 email 输入框
    return !!form.querySelector('input[type="email"]');
  }

  // 移除提交按钮的 disabled（React 重渲染可能加回，靠 MutationObserver 兜底）
  function enableButtons(){
    var btns = document.querySelectorAll('button[type="submit"][disabled], input[type="submit"][disabled]');
    for (var i=0;i<btns.length;i++){
      var b = btns[i];
      var f = b.closest ? b.closest('form') : null;
      if (isOurForm(f)) b.removeAttribute('disabled');
    }
  }

  function showDone(form){
    if (form.getAttribute('data-done') === '1') return;
    form.setAttribute('data-done','1');
    form.style.display = 'none';
    var m = MSG[lang()] || MSG.en;
    var box = document.createElement('div');
    box.className = 'form-done';
    box.style.cssText = 'text-align:center;padding:32px 0;';
    var h = document.createElement('h3');
    h.textContent = m[0];
    h.style.cssText = 'font-size:24px;font-weight:500;margin-bottom:12px;';
    var p = document.createElement('p');
    p.textContent = m[1];
    p.style.cssText = 'font-size:16px;opacity:.75;';
    box.appendChild(h); box.appendChild(p);
    if (form.parentNode) form.parentNode.insertBefore(box, form.nextSibling);
  }

  // 捕获阶段拦截：点提交按钮 -> 阻止 React 的表单校验/网络请求 -> 直接显示完成信息
  document.addEventListener('click', function(e){
    var b = e.target;
    while (b && b !== document && b.tagName !== 'BUTTON' && b.tagName !== 'INPUT') b = b.parentNode;
    if (!b || b === document) return;
    var isSubmit = (b.tagName === 'BUTTON' && b.type === 'submit') || (b.tagName === 'INPUT' && b.type === 'submit');
    if (!isSubmit) return;
    var form = b.closest ? b.closest('form') : null;
    if (!isOurForm(form)) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    showDone(form);
  }, true);

  document.addEventListener('submit', function(e){
    var form = e.target;
    if (!isOurForm(form)) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    showDone(form);
  }, true);

  function run(){ enableButtons(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  window.addEventListener('load', run);
  try {
    var mo = new MutationObserver(function(){ enableButtons(); });
    mo.observe(document.documentElement, {childList:true, subtree:true, attributes:true, attributeFilter:['disabled']});
  } catch(e){}
  [50,200,600,1500,3000].forEach(function(t){ setTimeout(run, t); });
})();
