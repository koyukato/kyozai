/* =====================================================================
   教材ページ用のイラスト部品（どの教材にも1行で入れられます）

   使い方：教材HTMLの </body> の直前に1行
     <script src="../../assets/kyozai-chara.js"></script>

   これで次のことが起きます。
   1. 画面の左下に「一覧へ」ボタン（魚つき）が出る
        右下にしたいとき： <script src="..." data-pos="right"></script>
        出したくないとき： <script src="..." data-back="off"></script>
   2. 教材の中に <div data-chara="uni-doudatta"></div> と書くと、そこにイラストが入る
        使える名前：sakana / sakana-ashi / soccer / uni / uni-doudatta /
                    kaeru-doudatta / gaan / doudatta（カエルかウニ君がランダム）
        大きさ：    <div data-chara="uni" data-size="120"></div>（px、省略で140）
   印刷するときは、どちらも表示されません。
   ===================================================================== */
(function(){
  var me=document.currentScript;
  if(!me)return;
  var root=me.src.replace(/assets\/kyozai-chara\.js(\?.*)?$/,'');
  var illust=root+'assets/illust/';
  var FILE={'sakana':'sakana.png','sakana-ashi':'sakana-ashi.png','soccer':'soccer.png','uni':'uni.png',
    'uni-doudatta':'uni-doudatta.png','kaeru-doudatta':'kaeru-doudatta.png','gaan':'gaan.png'};

  var css=document.createElement('style');
  css.textContent=
    '.kz-back{position:fixed;bottom:14px;z-index:9999;display:flex;align-items:center;gap:4px;padding:4px 12px 4px 4px;'+
    'background:#fff;color:#1b1b1b;border:2.5px solid #1b1b1b;border-radius:999px;box-shadow:3px 3px 0 #1b1b1b;'+
    'font:700 14px "BIZ UDPGothic","Yu Gothic UI","Meiryo",sans-serif;text-decoration:none;opacity:.88;transition:transform .15s,opacity .15s}'+
    '.kz-back:hover,.kz-back:focus-visible{opacity:1;transform:translate(-1px,-1px)}'+
    '.kz-back:focus-visible{outline:3px solid #2f7de1;outline-offset:2px}'+
    '.kz-back img{width:34px;height:34px;object-fit:contain;transform:scaleX(-1)}'+
    '.kz-chara{display:block;margin:12px auto;height:auto}'+
    '@media print{.kz-back,.kz-chara{display:none!important}}';
  document.head.appendChild(css);

  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
  ready(function(){
    // 1. 一覧へボタン
    if(me.getAttribute('data-back')!=='off'){
      var a=document.createElement('a');
      a.className='kz-back';a.href=root+'index.html';
      a.style[me.getAttribute('data-pos')==='right'?'right':'left']='14px';
      a.innerHTML='<img src="'+illust+'sakana.png" alt="">一覧へ';
      document.body.appendChild(a);
    }
    // 2. data-chara の場所にイラスト
    var els=document.querySelectorAll('[data-chara]');
    for(var i=0;i<els.length;i++){
      var el=els[i],name=el.getAttribute('data-chara');
      if(name==='doudatta')name=Math.random()<.5?'uni-doudatta':'kaeru-doudatta';
      if(!FILE[name])continue;
      var img=document.createElement('img');
      img.className='kz-chara';img.alt='';img.src=illust+FILE[name];
      img.style.width=(parseInt(el.getAttribute('data-size'),10)||140)+'px';
      el.innerHTML='';el.appendChild(img);
    }
  });
})();
