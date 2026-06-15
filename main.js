const questions = [
  {
    id: 'q1',
    text: 'Q1: パティ（お肉）のボリュームは？',
    options: [
      { label: 'シングル', value: 'single' },
      { label: 'ダブル', value: 'double' },
      { label: 'トリプル（肉好き！）', value: 'triple' }
    ]
  },
  {
    id: 'q2',
    text: 'Q2: チーズは乗せる？',
    options: [
      { label: '濃厚チェダーチーズ', value: 'cheese' },
      { label: 'なしで！', value: 'none' }
    ]
  },
  {
    id: 'q3',
    text: 'Q3: 追加したいこだわりトッピングは？',
    options: [
      { label: 'フレッシュなトマト＆レタス', value: 'classic' },
      { label: 'アボカド', value: 'avocado' },
      { label: 'カリカリベーコン', value: 'bacon' },
      { label: '辛口ハラペーニョ', value: 'jalapeno' }
    ]
  },
  {
    id: 'q4',
    text: 'Q4: 最後の決め手、ソースは？',
    options: [
      { label: '王道BBQ', value: 'bbq' },
      { label: 'コク旨テリヤキ', value: 'teriyaki' },
      { label: 'スパイシーチリ', value: 'chili' }
    ]
  }
];

let currentQuestionIndex = 0;
const selections = {};

document.addEventListener('DOMContentLoaded', () => {
  renderQuestion();

  document.getElementById('find-shop-btn').addEventListener('click', handleFindShop);
});

function renderQuestion() {
  const questionArea = document.getElementById('question-area');
  const questionText = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options-container');

  // アニメーションのリセット
  questionArea.classList.remove('fade-in');
  void questionArea.offsetWidth; // reflow を強制してアニメーションを再起動

  const q = questions[currentQuestionIndex];
  questionText.textContent = q.text;
  optionsContainer.innerHTML = '';

  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'diner-btn';
    btn.textContent = opt.label;
    btn.onclick = () => handleSelect(q.id, opt.value);
    optionsContainer.appendChild(btn);
  });

  questionArea.classList.add('fade-in');
}

function handleSelect(questionId, value) {
  selections[questionId] = value;
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('question-area').classList.remove('active');
  const resultArea = document.getElementById('result-area');
  resultArea.classList.remove('hidden');
  resultArea.classList.add('active', 'fade-in');

  buildBurger();
}

function buildBurger() {
  const stage = document.getElementById('burger-stage');
  stage.innerHTML = '';

  const ingredientsToDrop = [];

  // 下から順に積み重ねる配列を作成する
  // HTML側では column-reverse としているので、配列に追加した順にDOM要素を追加すれば、
  // 最初に追加したものが下、最後に追加したものが上になる。

  // 1. 下バンズ
  ingredientsToDrop.push({ class: 'bun-bottom' });

  // 2. Q1のパティ
  let pattyCount = 1;
  if (selections.q1 === 'double') pattyCount = 2;
  if (selections.q1 === 'triple') pattyCount = 3;
  for (let i = 0; i < pattyCount; i++) {
    ingredientsToDrop.push({ class: 'patty' });
  }

  // 3. Q2のチーズ
  if (selections.q2 === 'cheese') {
    ingredientsToDrop.push({ class: 'cheese' });
  }

  // 4. Q3のトッピング
  if (selections.q3 === 'classic') {
    ingredientsToDrop.push({ class: 'lettuce' });
    ingredientsToDrop.push({ class: 'tomato' });
  } else if (selections.q3 === 'avocado') {
    ingredientsToDrop.push({ class: 'avocado' });
  } else if (selections.q3 === 'bacon') {
    ingredientsToDrop.push({ class: 'bacon' });
  } else if (selections.q3 === 'jalapeno') {
    ingredientsToDrop.push({ class: 'jalapeno' });
  }

  // 5. Q4のソース
  if (selections.q4 === 'bbq') {
    ingredientsToDrop.push({ class: 'sauce sauce-bbq' });
  } else if (selections.q4 === 'teriyaki') {
    ingredientsToDrop.push({ class: 'sauce sauce-teriyaki' });
  } else if (selections.q4 === 'chili') {
    ingredientsToDrop.push({ class: 'sauce sauce-chili' });
  }

  // 6. 上バンズ
  ingredientsToDrop.push({ class: 'bun-top' });

  // DOMに要素を追加し、時間差でアニメーションを実行
  ingredientsToDrop.forEach((ing, index) => {
    const el = document.createElement('div');
    el.className = `ingredient ${ing.class}`;
    // 上から降ってくるアニメーションの遅延設定
    // 後から追加する（=上に積む）要素ほど、少し遅れて降ってくる
    el.style.animationDelay = `${index * 0.15}s`;
    
    // ハラペーニョの場合、内部に要素をいくつか置く
    if (ing.class === 'jalapeno') {
      el.innerHTML = '<div class="jalapeno-item"></div>';
    }

    stage.appendChild(el);
  });
}

function getDiagnosticFeature(selections) {
  if (selections.q3 === 'avocado') return { feature: "アボカド", chains: ["フレッシュネスバーガー", "クア・アイナ", "KUA`AINA"] };
  if (selections.q3 === 'jalapeno') return { feature: "スパイシーハラペーニョ", chains: ["バーガーキング", "ウェンディーズ"] };
  if (selections.q4 === 'teriyaki') return { feature: "テリヤキ", chains: ["モスバーガー", "マクドナルド"] };
  if (selections.q1 === 'triple' || selections.q1 === 'double') return { feature: "ボリューム満点のお肉", chains: ["バーガーキング", "シェイクシャック", "クア・アイナ"] };
  if (selections.q2 === 'cheese') return { feature: "濃厚チーズ", chains: ["シェイクシャック", "バーガーキング", "マクドナルド"] };
  return { feature: "定番クラシック", chains: ["フレッシュネスバーガー", "モスバーガー"] };
}

async function fetchRealShop(lat, lng, selections) {
  const diag = getDiagnosticFeature(selections);
  
  // Overpass API を使用して半径10km以内のハンバーガー関連店舗を検索
  const query = `
    [out:json][timeout:10];
    (
      node["cuisine"~"burger"](around:10000, ${lat}, ${lng});
      node["name"~"バーガー"](around:10000, ${lat}, ${lng});
      node["name"~"Burger"](around:10000, ${lat}, ${lng});
    );
    out 50;
  `;
  const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
  
  let shops = [];
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    if (data && data.elements && data.elements.length > 0) {
      shops = data.elements.map(e => e.tags.name).filter(n => n);
    }
  } catch (e) {
    console.error("Overpass API Error:", e);
  }

  let recommendedShop = null;
  // 診断結果にマッチする有名チェーンが近隣にあれば優先して選ぶ
  for (const shop of shops) {
    if (diag.chains.some(chain => shop.includes(chain))) {
      recommendedShop = shop;
      break;
    }
  }

  // なければ近隣の店舗からランダムに1つ
  if (!recommendedShop && shops.length > 0) {
    recommendedShop = shops[Math.floor(Math.random() * shops.length)];
  }

  // それでもなければフォールバック
  if (!recommendedShop) {
    const fallbacks = diag.chains.length > 0 ? diag.chains : ["モスバーガー", "バーガーキング", "フレッシュネスバーガー"];
    recommendedShop = fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

  return { shopName: recommendedShop, feature: diag.feature };
}

function handleFindShop() {
  const spinner = document.getElementById('loading-spinner');
  const resultArea = document.getElementById('shop-result-area');
  const btn = document.getElementById('find-shop-btn');

  btn.style.display = 'none';
  spinner.classList.remove('hidden');
  resultArea.classList.remove('slide-in');
  resultArea.classList.add('hidden');

  if (!navigator.geolocation) {
    showShopResult("位置情報がサポートされていません。");
    return;
  }

  // 演出として最低1.5秒はローディングを見せる
  const startTime = Date.now();

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      console.log(`位置情報取得: 緯度${lat}, 経度${lng}`);
      
      const shopInfo = await fetchRealShop(lat, lng, selections);
      
      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, 1500 - elapsed);
      
      setTimeout(() => {
        showShopResult(null, shopInfo);
      }, delay);
    },
    (error) => {
      console.warn('Geolocation Error:', error);
      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, 1500 - elapsed);
      
      setTimeout(() => {
        showShopResult("お店の検索に失敗しました。");
      }, delay);
    }
  );
}

function showShopResult(errorMsg = null, shopInfo = null) {
  const spinner = document.getElementById('loading-spinner');
  const resultArea = document.getElementById('shop-result-area');
  
  spinner.classList.add('hidden');
  resultArea.classList.remove('hidden');

  if (errorMsg) {
    resultArea.innerHTML = `<h3>${errorMsg}</h3>`;
  } else if (shopInfo !== null) {
    const encodedName = encodeURIComponent(shopInfo.shopName);
    // 店舗名でGoogleマップ検索を行うリンク
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodedName}`;
    
    resultArea.innerHTML = `
      <h3>あなたにぴったりのハンバーガー屋さん</h3>
      <div class="shop-list-mock">
        <div class="shop-item">
          <div class="shop-icon">🍔</div>
          <div class="shop-info">
            <h4>${shopInfo.shopName}</h4>
            <p>診断結果「${shopInfo.feature}」がおすすめのハンバーガ屋です！</p>
            <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="map-link">このお店をGoogleマップで検索</a>
          </div>
        </div>
      </div>
    `;
  }
  
  // ちょっと遅延させてスライドインアニメーションを確実に行う
  setTimeout(() => {
    resultArea.classList.add('slide-in');
  }, 50);
}
