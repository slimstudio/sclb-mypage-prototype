/* 【仮】表示のON/OFFトグル
   - 文中の「【仮…】」テキストを span.tempmark に包み、.temp / .temp-note と一括で表示切替
   - 状態は localStorage に保存（ページをまたいで維持）
   - URLに ?clean=1 を付けると強制OFF（スクショ用） */
(function(){
  var KEY = "sclb-temp-off";

  function wrapTempMarks(){
    var re = /【仮[^】]*】/;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var targets = [];
    while (walker.nextNode()) {
      var n = walker.currentNode;
      if (n.parentElement && n.parentElement.closest("script,style,.tempmark")) continue;
      if (re.test(n.nodeValue)) targets.push(n);
    }
    targets.forEach(function(n){
      var frag = document.createDocumentFragment();
      n.nodeValue.split(/(【仮[^】]*】)/).forEach(function(t){
        if (!t) return;
        if (/^【仮/.test(t)) {
          var sp = document.createElement("span");
          sp.className = "tempmark";
          sp.textContent = t;
          frag.appendChild(sp);
        } else {
          frag.appendChild(document.createTextNode(t));
        }
      });
      n.parentNode.replaceChild(frag, n);
    });
  }

  function isOff(){
    if (/[?&]clean=1/.test(location.search)) return true;
    return localStorage.getItem(KEY) === "1";
  }

  function render(btn){
    var off = document.documentElement.classList.contains("temp-off");
    btn.innerHTML = '<span class="dot"></span>【仮】表示：' + (off ? "OFF" : "ON");
  }

  function init(){
    wrapTempMarks();
    if (isOff()) document.documentElement.classList.add("temp-off");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "temp-switch";
    btn.addEventListener("click", function(){
      var off = document.documentElement.classList.toggle("temp-off");
      localStorage.setItem(KEY, off ? "1" : "0");
      render(btn);
    });
    document.body.appendChild(btn);
    render(btn);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
