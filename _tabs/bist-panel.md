---
icon: fas fa-chart-line
order: 5
title: BIST Yön Paneli
---

<div class="bist-app">
  <header>
    <h1>BIST Yön Paneli (Android)</h1>
    <p>Karar destek ekranı · yatırım tavsiyesi değildir.</p>
  </header>

  <section class="prob-grid">
    <article class="card rise">
      <h2>Yükseliş</h2>
      <strong id="riseProb">0%</strong>
    </article>
    <article class="card fall">
      <h2>Düşüş</h2>
      <strong id="fallProb">0%</strong>
    </article>
    <article class="card neutral">
      <h2>Nötr</h2>
      <strong id="neutralProb">0%</strong>
    </article>
  </section>

  <section class="card signal">
    <h2>Genel Sinyal</h2>
    <p id="signalText">Hesaplanıyor...</p>
    <small id="riskText">Risk: -</small>
  </section>

  <section class="card levels">
    <h2>Kritik Seviyeler</h2>
    <div class="row"><span>Destek</span><strong id="supportLevel">-</strong></div>
    <div class="row"><span>Direnç</span><strong id="resistanceLevel">-</strong></div>
  </section>

  <section class="card reasons">
    <h2>Bugün piyasayı etkileyen 5 ana neden</h2>
    <ol id="reasonList"></ol>
  </section>

  <section class="card factors">
    <h2>Ağırlıklı AI Faktörleri</h2>
    <ul id="factorList"></ul>
  </section>
</div>

<style>
.bist-app {max-width: 460px; margin: 0 auto; display: grid; gap: 12px;}
.bist-app header h1 {font-size: 1.2rem; margin-bottom: 4px;}
.bist-app header p {font-size: .9rem; opacity: .8;}
.prob-grid {display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}
.card {border-radius:14px;padding:12px;border:1px solid var(--card-border-color,#ccc);background:var(--card-bg,#fff);}
.card h2 {font-size:.9rem;margin:0 0 6px;}
.card strong {font-size:1.2rem;}
.rise {border-color:#1b8f4a;}
.fall {border-color:#b23636;}
.neutral {border-color:#bb8d11;}
.signal p {font-size:1rem;font-weight:700;margin:0 0 4px;}
.row {display:flex;justify-content:space-between;padding:4px 0;}
.reasons ol {margin:0;padding-left:18px;}
.reasons li, .factors li {font-size:.9rem;margin-bottom:4px;}
.factors ul {margin:0;padding-left:16px;}
@media (max-width: 380px){
  .prob-grid {grid-template-columns:1fr;}
}
</style>

<script>
(() => {
  const weights = {
    technical: 0.30,
    globalRisk: 0.20,
    fxRatePressure: 0.20,
    newsFlow: 0.15,
    macroData: 0.15
  };

  const live = {
    technical: 67,
    globalRisk: 58,
    fxRatePressure: 46,
    newsFlow: 61,
    macroData: 55,
    support: '10.850',
    resistance: '11.250',
    risk: 'Orta',
    reasons: [
      'Bankacılık endeksinde hacim artışı ve kısa vadeli trend desteği',
      'ABD 10 yıllık faizindeki dalgalanma risk iştahını sınırlıyor',
      'Dolar/TL baskısı devam ederken CDS tarafı dengeleniyor',
      'Seçili KAP açıklamalarında operasyonel büyüme vurgusu',
      'Fed ve TCMB faiz beklentileri belirsizliği artırıyor'
    ]
  };

  const score = Object.keys(weights).reduce((sum, key) => sum + live[key] * weights[key], 0);
  const rise = Math.round(score);
  const fall = Math.round((100 - score) * 0.75);
  const neutral = Math.max(0, 100 - rise - fall);

  const signal = rise >= 60 ? 'Pozitif / Temkinli Alım' : rise >= 48 ? 'Nötr / Seçici' : 'Riskli / Defansif';

  const setText = (id, text) => {
    const node = document.getElementById(id);
    if (node) node.textContent = text;
  };

  setText('riseProb', `%${rise}`);
  setText('fallProb', `%${fall}`);
  setText('neutralProb', `%${neutral}`);
  setText('signalText', signal);
  setText('riskText', `Risk: ${live.risk}`);
  setText('supportLevel', live.support);
  setText('resistanceLevel', live.resistance);

  const reasonList = document.getElementById('reasonList');
  live.reasons.forEach((reason) => {
    const li = document.createElement('li');
    li.textContent = reason;
    reasonList.appendChild(li);
  });

  const labels = {
    technical: 'Teknik Görünüm (%30)',
    globalRisk: 'Küresel Risk İştahı (%20)',
    fxRatePressure: 'Döviz/Faiz Baskısı (%20)',
    newsFlow: 'Haber Akışı (%15)',
    macroData: 'Makro Veri (%15)'
  };

  const factorList = document.getElementById('factorList');
  Object.keys(weights).forEach((key) => {
    const li = document.createElement('li');
    li.textContent = `${labels[key]}: ${live[key]}/100`;
    factorList.appendChild(li);
  });
})();
</script>
