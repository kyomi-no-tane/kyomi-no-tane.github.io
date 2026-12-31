/* 興味のたね: いま開かれているセールと無料公開を、期間の間だけ出します。日本時間で見て、終わった物は出しません。 */
(() => {
  "use strict";
  const S = {"kodansha":{"g":"sale","s":"2026-12-18T00:00","e":"2026-12-31T23:59","d":"12月31日（木）","u":"https://prtimes.jp/main/html/rd/p/000009310.000001719.html","ul":"講談社の発表","l":["漫画の<wbr>電子版の<wbr>1〜3巻が、<wbr>講談社の<wbr>年末セールの<wbr>対象です。<wbr>値段は、<wbr>お店の<wbr>ページで<wbr>確かめてください。","漫画の<wbr>電子版の<wbr>1〜2巻が、<wbr>講談社の<wbr>年末セールの<wbr>対象です。<wbr>値段は、<wbr>お店の<wbr>ページで<wbr>確かめてください。"],"c":"電子版セール 12/31まで"},"afternoon":{"g":"sale","s":"2026-12-22T00:00","e":"2027-01-04T23:59","d":"1月4日（月）","u":"https://prtimes.jp/main/html/rd/p/000009310.000001719.html","ul":"講談社の発表","l":["漫画の<wbr>電子版の<wbr>1〜3巻が、<wbr>講談社<wbr>『アフタヌーン』の<wbr>フェアの<wbr>対象です。<wbr>値段は、<wbr>お店の<wbr>ページで<wbr>確かめてください。","漫画の<wbr>電子版の<wbr>1〜2巻が、<wbr>講談社<wbr>『アフタヌーン』の<wbr>フェアの<wbr>対象です。<wbr>値段は、<wbr>お店の<wbr>ページで<wbr>確かめてください。","漫画の<wbr>電子版の<wbr>1巻が、<wbr>講談社<wbr>『アフタヌーン』の<wbr>フェアの<wbr>対象です。<wbr>値段は、<wbr>お店の<wbr>ページで<wbr>確かめてください。","漫画の<wbr>電子版の<wbr>全1巻が、<wbr>講談社<wbr>『アフタヌーン』の<wbr>フェアの<wbr>対象です。<wbr>値段は、<wbr>お店の<wbr>ページで<wbr>確かめてください。"],"c":"電子版セール 1/4まで"},"kindle":{"g":"sale","s":"2026-12-25T00:00","e":"2027-01-07T23:59","d":"1月7日（木）","u":"https://internet.watch.impress.co.jp/docs/shopping/2167917.html","ul":"INTERNET Watchの記事（12月25日）","l":[],"c":"電子版セール 1/7まで"},"kadokawa":{"g":"sale","s":"2026-12-25T00:00","e":"2027-01-07T23:59","d":"1月7日（木）","u":"https://bookwalker.jp/select/5092/","ul":"BOOK☆WALKERの案内","l":[],"c":"電子版セール 1/7まで"},"survival-himaraya":{"g":"free","s":"2026-12-25T00:00","e":"2026-12-31T23:59","d":"12月31日（木）","u":"https://prtimes.jp/main/html/rd/p/000002520.000004702.html","ul":"朝日新聞出版の発表","l":["公式サイト<wbr>「サバイバル図書館」で、<wbr>1巻を<wbr>1冊まる<wbr>ごと<wbr>無料で<wbr>読めます。"],"n":"無料の<wbr>会員登録が<wbr>必要です。","c":"期間限定の無料 12/31まで"},"survival-angkor":{"g":"free","s":"2027-01-01T00:00","e":"2027-01-07T23:59","d":"1月7日（木）","u":"https://prtimes.jp/main/html/rd/p/000002520.000004702.html","ul":"朝日新聞出版の発表","l":["公式サイト<wbr>「サバイバル図書館」で、<wbr>1巻を<wbr>1冊まる<wbr>ごと<wbr>無料で<wbr>読めます。"],"n":"無料の<wbr>会員登録が<wbr>必要です。","c":"期間限定の無料 1/7まで"},"magapoke":{"g":"free","s":"2026-12-31T00:00","e":"2027-01-06T23:59","d":"1月6日（水）","u":"https://prtimes.jp/main/html/rd/p/000009333.000001719.html","ul":"講談社の発表","l":["講談社の<wbr>アプリ<wbr>「マガポケ」で、<wbr>漫画を<wbr>3巻まで<wbr>無料で<wbr>読めます。"],"c":"期間限定の無料 1/6まで"},"dandadan":{"g":"free","s":"2026-12-31T00:00","e":"2027-01-08T23:59","d":"1月8日（金）","u":"https://shonenjumpplus.com/episode/14369603304938009540","ul":"少年ジャンプ+の作品ページ","l":["公式サイト<wbr>「<span class=\"nw\">少年ジャンプ+</span>」で、<wbr>漫画を<wbr>38話分<wbr>無料で<wbr>読めます。"],"c":"期間限定の無料 1/8まで"},"webry":{"g":"free","s":"2026-12-20T00:00","e":"2027-01-12T23:59","d":"1月12日（火）","u":"https://prtimes.jp/main/html/rd/p/000000457.000014185.html","ul":"運営会社の発表","l":["小学館の<wbr>アプリ<wbr>「サンデーう<wbr>ぇぶり」で、<wbr>漫画の<wbr>一部の<wbr>巻を<wbr>無料で<wbr>読めます。","小学館の<wbr>アプリ<wbr>「サンデーう<wbr>ぇぶり」で、<wbr>小学館版の<wbr>漫画<wbr>『猫猫の<wbr>後<wbr>宮謎解き手帳』の<wbr>一部の<wbr>巻を<wbr>無料で<wbr>読めます。"],"c":"期間限定の無料 1/12まで"},"matomegai":{"g":"gift","s":"2026-12-11T00:00","e":"2027-01-14T23:59","d":"1月14日（木）","u":"https://forest.watch.impress.co.jp/docs/bookwatch/sale/2163867.html","ul":"窓の杜の記事（12月11日）","l":[]},"shueisha":{"g":"gift","s":"2026-12-01T00:00","e":"2027-01-31T23:59","d":"1月31日（日）","u":"https://shueisha-mangasai.jp/","ul":"公式サイト","l":["集英社の<wbr>電子版を<wbr>買った<wbr>人は、<wbr>図書カードなどが<wbr>当たる<wbr>「集英社マンガ祭」に<wbr>応募できます。"]},"nintendo":{"g":"game","s":"2026-12-28T00:00","e":"2027-01-11T23:59","d":"1月11日（月）","u":"https://store-jp.nintendo.com/feature/feature_nintendonysale/","ul":"任天堂の案内","l":["ダウンロード版が、<wbr>ニンテンドーeショップの<wbr>新春セールの<wbr>対象です。<wbr>値段は、<wbr>お店の<wbr>ページで<wbr>確かめてください。"],"c":"ダウンロード版セール 1/11まで"},"hatsuuri":{"g":"event","s":"2027-01-03T09:00","e":"2027-01-07T23:59","d":"1月7日（木）","u":"https://www.aboutamazon.jp/news/retail/amazon-2027-new-year-sale","ul":"Amazonの発表","l":[]}};
  const W = {"shingeki-no-kyojin":{"kodansha":0},"chihayafuru":{"kodansha":0},"daiya-no-a":{"kodansha":0},"nodame-kantaabire":{"kodansha":0},"days":{"kodansha":0},"beibiisuteppu":{"kodansha":0},"shura-no-koku":{"kodansha":0},"kyokou-suiri":{"kodansha":0},"yubisakito-renren":{"kodansha":1},"banjou-no-orion":{"kodansha":0},"medarisuto":{"afternoon":0,"magapoke":0},"houseki-no-kuni":{"afternoon":0},"buruupiriodo":{"afternoon":0},"sukippu-to-roofaa":{"afternoon":0},"ookiku-furi-kabutte":{"afternoon":0},"hisutorie":{"afternoon":0},"kiseijuu":{"afternoon":0},"vinrando-saga":{"afternoon":0},"daauin-jihen":{"afternoon":0},"wandansu":{"afternoon":0},"nami-yo-kii-tekure":{"afternoon":0},"chuu-nomanimani":{"afternoon":0},"yokohama-kaidashi-kikou":{"afternoon":0},"furajairu":{"afternoon":0},"isakku":{"afternoon":0},"gatsu-ni-hoe-rannee":{"afternoon":0},"ten-no-ketsumyaku":{"afternoon":1},"shionno-ou":{"afternoon":1},"tenchi-meisatsu":{"afternoon":1},"bokuranoyoake":{"afternoon":2},"hakkusu":{"afternoon":2},"dizainzu":{"afternoon":2},"warera-kontakutei":{"afternoon":3},"himaraya-no-sabaibaru":{"survival-himaraya":0},"ankooru-watto-no-sabaibaru":{"survival-angkor":0},"dandadan":{"dandadan":0},"major-2nd":{"webry":0},"kusuriya-nohitorigoto":{"webry":1},"taiko-no-tatsujin-dondafurufesuteibaru":{"nintendo":0},"minecraft-mainkurafuto":{"nintendo":0},"momotaroudentetsu-2-anatano-machi-mo-kit":{"nintendo":0},"a-ressha-de-iko-u-hajimaru-kankou-keikak":{"nintendo":0}};
  const M = {"shueisha":"dandadan maruko-jiyuukenkyuu moshimo-momotarou-macho kochira-katsushikaku-kameari-kouenmae-ha maruko-manner bokuno-doubutsuen-nikki shounen-ashibe ryousan-konchuu ryousan-seibutsu hyakujuu-gattai ryousan-chikyuu denki-next-rachel-carson kyouryuudaikikou ryousan-kyouryuu kanata-no-asutora hijiri-toushi-hoshiya ryousan-uchuu kamigami-no-sanrei dr-dmat m8-emueito tsunami-tsunami toukyoudai-kouzui kumo-no-ou ryousan-kishou yomanakattara-choukiken rajieeshonhausu dr-eggs-dokutaaeggusu shrink-seishinkai-yowai mesu-yo-kagayake yodakano-kataomoi maruko-tomodachi ryousan-jintai jintai-rescue denki-next-kitasato tooki-rakujitsu dr-stone tennen-kokekkoo densha-de-iko-u chizu-to-kobushi ryousan-chiri ryousan-chizu chibimaru-ko-chan maruko-shunkashuutou ryousan-edo raamen-akaneko sarariiman-kintarou gokusen kabushikigaisha-majirumie real-clothes ryousan-sangyou shuueisha-gakushuu-manga-nippon-no-rekis nige-jouzu-no-wakagimi rurouni-kenshin goorudenkamui jin-hitoshi hana-no-keiji-kumo-nokanatani gunjou-senki-gunjoosenki ashigaaru gintama sengoku-beesubooru sai-ou-no-tate sengoku-hime kimetsu-no-yaiba denki-next-tsuda-umeko ryousan-nihonshi denki-sengoku kingudamu berusaiyu-nobara gakushuu-manga-sekai-no-denki-next-ejiso garireo-garirei-soredemo-chikyuu-ha-ugok ado-asutora-sukipio-to-hannibaruu houshin-engi-fujisaki-ryuu aka-ryuuou tenchi-wo-kurau sebek-chan gakushuu-manga-sekai-no-rekishi-shuueish maruko-kakezan-warizan maruko-bunsuu-shousuu maruko-keisanryoku ryosan-kakezan hikaru-no-go kokoha-imaka-ra-rinri-desu angou-gakuen-noiroha liar-game one-outs yuu-gi-ou monono-ho haipaainfureeshon kansayaku-nozaki-shuuhei yoru-nige-ya-honpo kamo-no-negi-niha-doku-gaaru death-note mashle ryousan-kuni-no-shikumi maruko-okane denki-next-shibusawa dr-suranpu majingaa-z youtube-kyoshitsu manten-gettoshiriizu-chibimaru-ko-channo akane-hanashi bakuman yuukoku-no-moriaatei shoohashooten makumusubi kodomonoomocha maruko-sakubun maruko-happyou maruko-yojijukugo maruko-kanyouku maruko-keigo maruko-kanji-tsukaiwake maruko-gogen maruko-bunpou maruko-hyougen maruko-nandoku maruko-dokusho-kansoubun maruko-kanji manten-gettoshiriizu-chibimaru-ko-channo-2 manten-gettoshiriizu-chibimaru-ko-channo-3 gyagumanga-hiyori chibimaru-ko-channo-koten-kyoushitsu ankoku-shinwa shootosongu maruko-haiku maruko-shougakusei-eigo kono-oto-tomare futsuuno-keion-bu hibi-rokku swan-hakuchou arabesuku aozora-eeru kakukakushikajika rukkubakku hidari-kikino-eren hachimitsu-to-kuroobaa kishibe-rohan-ruuvuru-he-iku hetappimanga-kenkyuusho-r jiverunii-no-shokutaku haikyuu slam-dunk kyaputen-tsubasa kuroko-no-basuke hi-no-maru-sumou tenisu-no-oujisama ao-no-hako kyaputen-chibaakio aishiirudo-21 rookies riaru-inoue-takehiko eesu-wonerae atakku-no-1 hoissuru dorafutokingu raijinguinpakuto eikou-naki-tensai-tachi bungo-bungo daiyamondo-no-kouzai boukyaku-batterii midorino-makibaoo samurai-jaiantsu sankyuupitchi kirishima-bukatsu-yamerutteyo chia-danshi hyakuhachi ginga-no-waarudokappu captain-tsubasa-soccer-kyoushitsu yoroshiku-mekadokku toruko-de-watashi-mo-kangae-ta one-piece kikyuu-ni-notte-go-shuukan denki-next-nakamura-tetsu yumeiro-pateishieeru karei-naru-shokutaku tonkatsu-dj-age-tarou oishii-kankei edo-mae-sushi-shokunin-kirarano-shigoto ippon-houchou-mantarou houchou-nin-ajihei fuwa-recipe kenshuui-nana-ko ousama-no-shitate-ya beshari-kurashi umi-no-mie-ru-rihatsuten masukareedo-hoteru maruko-shigoto mama-ha-tenparisuto papa-told-me go-kinjo-monogatari spy-x-family mikazuki maruko-seiri-seiton maruko-benkyouhou maruko-jikan maruko-tezukuri jujutsu-kaisen chainsaw-man oshi-no-ko sakamoto-days boku-no-hero-academia dragon-ball"};
  const T = {"kodansha":"講談社の<wbr>漫画の<wbr>セール：<wbr>『進撃の<wbr>巨人』<wbr>『ちはや<wbr>ふる』など<wbr>10作品","survival-himaraya":"学習漫画<wbr>『ヒマラヤの<wbr>サバイバル1』が<wbr>1冊まる<wbr>ごと<wbr>無料","survival-angkor":"学習漫画<wbr>『アンコール・ワットの<wbr>サバイバル1』が<wbr>1冊まる<wbr>ごと<wbr>無料","afternoon":"『アフタヌーン』の<wbr>漫画の<wbr>セール：<wbr>『メダリスト』<wbr>『宝石の<wbr>国』など<wbr>23作品","hatsuuri":"Amazonの<wbr>初売り","kindle":"Kindleの<wbr>年末年始セール","nintendo":"Switchの<wbr>ソフトの<wbr>セール：<wbr>『Minecraft』<wbr>『桃太郎電鉄2』など<wbr>4作品","magapoke":"『メダリスト』が<wbr>3巻まで<wbr>無料","kadokawa":"KADOKAWAの<wbr>電子版の<wbr>セール","webry":"サンデーう<wbr>ぇぶりの<wbr>漫画の<wbr>無料開放","dandadan":"『ダンダダン』が<wbr>38話分<wbr>無料","matomegai":"Kindleの<wbr>まとめ買いで<wbr>ポイントが<wbr>付く","shueisha":"集英社の<wbr>電子版を<wbr>買うと、<wbr>プレゼントに<wbr>応募できる"};
  const C = "12月31日に確認";
  const t0 = (x) => Date.parse(x + "+09:00"), t1 = (x) => t0(x) + 60000;
  const on = (k) => { const n = Date.now(); return n >= t0(S[k].s) && n < t1(S[k].e); };
  const today = () => new Date(Date.now() + 32400000).toISOString().slice(0, 10);
  const until = (k) => (S[k].e.slice(0, 10) === today() ? "きょう（" + S[k].d.replace(/（.*/, "") + "）" : S[k].d) + "まで";
  const slugOf = (h) => (/^\/work\/([^/#?]+)\//.exec(h) || [])[1];
  for (const k in M) for (const s of M[k].split(" ")) (W[s] = W[s] || {})[k] = 0;
  const keys = (s) => Object.keys(W[s] || {}).filter(on);
  const line = (k, s) => S[k].l[W[s][k]];
  const link = (u, t) => `<a href="${u}" rel="noopener">${t}</a>`;
  const more = '<a href="/sale/">ほかのセール</a>';
  const isSale = (k) => S[k].g === "sale" || S[k].g === "game";
  const NAME = { free: "期間限定の無料", gift: "プレゼント" };
  const boxHtml = (ks, s) => ks.map((k) => `<p class="sl-h"><b>${S[k].g === "game" ? "ダウンロード版セール中" : "電子版セール中"}</b><span>${until(k)}</span></p><p>${line(k, s)}</p>`).join("");
  const srcHtml = (ks) => `<p class="sl-s">${ks.map((k) => link(S[k].u, S[k].ul)).join("")}${more}<span>${C}</span></p>`;
  const restHtml = (ks, s, note) => ks.map((k) => `<p class="sl-f"><b>${NAME[S[k].g]}</b>${line(k, s)}${note && S[k].n || ""}<span class="nw">${until(k)}</span>です。 ${link(S[k].u, S[k].ul)}</p>`).join("");

  // トップの小窓から使う（作品のページの名前 → 中身。セールが無ければ空）
  window.kyomiSale = (s, note = true) => {
    const ks = keys(s), a = ks.filter(isSale), b = ks.filter((k) => !isSale(k));
    return { box: a.length ? boxHtml(a, s) : "", kindle: a.some((k) => S[k].g === "sale"), src: a.length ? srcHtml(a) : "", rest: restHtml(b, s, note) };
  };

  function work() {
    const s = slugOf(location.pathname), box = s && document.querySelector("section.gobox");
    if (!box) return;
    const kd = box.querySelector(".kdl"), first = box.querySelector(".go:not(.kdl)");
    // 前に出した分をかたづけてから、出し直す
    if (kd && kd.closest(".sl")) { first.after(kd); kd.querySelectorAll("a").forEach((a) => a.classList.remove("ab")); }
    box.querySelectorAll(".sl, .sl-f").forEach((x) => x.remove());
    const r = window.kyomiSale(s, !box.querySelector(".sv"));
    if (r.box) {
      const d = document.createElement("div");
      d.className = "sl";
      d.innerHTML = r.box + r.src;
      if (kd && r.kindle) { kd.querySelectorAll("a").forEach((a) => a.classList.add("ab")); d.insertBefore(kd, d.querySelector(".sl-s")); }
      box.querySelector("h2").after(d);
    }
    if (r.rest) {
      const g = [...box.querySelectorAll(".go")].filter((x) => !x.closest(".sl, nav")).pop() || first;
      g.insertAdjacentHTML("afterend", r.rest);
    }
  }

  // 一覧のカードの短い札
  function cards() {
    document.querySelectorAll(".slt").forEach((x) => x.remove());
    document.querySelectorAll('.rel-works li > a[href^="/work/"], .works .w h3 a[href^="/work/"]').forEach((a) => {
      const h = a.closest("h3"), kd = (h ? h.parentNode.querySelector(".kd") : a.querySelector(".meta"))?.textContent || "";
      if (/^(アニメ|映画|ドラマ|番組)/.test(kd)) return; // 同じ作品でも、アニメや映画のカードには付けない
      const k = keys(slugOf(a.getAttribute("href"))).find((x) => S[x].c);
      if (!k) return;
      const e = document.createElement("span");
      e.className = "slt";
      e.textContent = S[k].c;
      if (h) h.after(e); else (a.querySelector("strong") || a).after(e);
    });
  }

  // トップの段（開いている物があるときだけ、3つまで）
  function strip() {
    const q = document.querySelector("ul.quick");
    document.querySelectorAll(".slb").forEach((x) => x.remove());
    const ks = Object.keys(T).filter(on);
    if (!q || !ks.length) return;
    q.insertAdjacentHTML("afterend", `<section class="slb" aria-labelledby="slb-h"><h2 id="slb-h">いまのセールと無料公開</h2><ul>${ks.slice(0, 3).map((k) =>
      `<li><a href="/sale/#${k}"><span>${T[k]}</span><small>${until(k)}</small></a></li>`).join("")}</ul><p><a href="/sale/">${ks.length > 3 ? "ほかのセールと無料公開も見る" : "くわしく見る"}</a></p></section>`);
    document.querySelector(".slb").hidden = q.hidden; // 検索しているときは出さない
  }

  // まとめのページ: 終わった物を消し、始まった物を上へ移す
  function list() {
    const now = document.getElementById("sl-now");
    if (!now) return;
    const n = Date.now();
    document.querySelectorAll(".si").forEach((x) => {
      if (n >= t1(x.dataset.e)) { x.remove(); return; }
      if (n < t0(x.dataset.s)) return;
      if (!now.contains(x)) document.getElementById("g-" + x.dataset.g).append(x);
      x.querySelectorAll("[data-on]").forEach((y) => { y.hidden = false; });
      if (x.dataset.e.slice(0, 10) === today() && !x.querySelector(".si-now")) x.querySelector(".si-d").insertAdjacentHTML("beforeend", '<span class="si-now">きょうまで</span>');
    });
    document.querySelectorAll(".sg").forEach((g) => {
      g.hidden = !g.querySelector(".si");
      const c = document.querySelector(`.toc [data-g="${g.id.slice(2)}"]`);
      if (c) c.hidden = g.hidden;
    });
    now.querySelector(".sl-none").hidden = !!now.querySelector(".si");
  }

  const css = document.createElement("style");
  css.textContent = `
.sl { background: #fdf1e0; border: 1px solid #f0cf9f; border-radius: 8px; padding: 10px 12px 6px; margin-block-end: 10px; }
.sl p { margin: 0 0 4px; word-break: keep-all; overflow-wrap: anywhere; }
.sl-h { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 10px; font-weight: 700; }
.sl-h b { background: #a8521a; color: #fff; border-radius: 4px; padding: 0 8px; font-size: .8125rem; line-height: 1.7; }
.sl p.sl-s { display: flex; flex-wrap: wrap; align-items: center; gap: 0 14px; font-size: .8125rem; color: #5f5f5f; margin: 0; }
.sl-s a { display: inline-flex; align-items: center; min-block-size: 40px; }
.sl-f { margin: 4px 0 8px; font-size: .9375rem; line-height: 1.7; word-break: keep-all; overflow-wrap: anywhere; }
.sl-f b { display: inline-block; border: 1px solid #1f6b4a; color: #1f6b4a; border-radius: 4px; padding: 0 6px; margin-inline-end: 6px; font-size: .75rem; line-height: 1.7; }
.slt { display: block; justify-self: start; inline-size: fit-content; background: #fdf1e0; color: #7a4205; border-radius: 4px; padding: 0 7px; font-size: .75rem; font-weight: 700; line-height: 1.8; }
.si-now { color: #9a2a1e; }
.slb { background: #fdf1e0; border-radius: 8px; padding: 12px 14px 4px; margin-block: 4px 14px; min-inline-size: 0; }
.slb h2 { margin: 0 0 4px; padding: 0; border: 0; background: none; font-size: 15px; line-height: 1.5; }
.slb ul { list-style: none; margin: 0; padding: 0; }
.slb li a { display: grid; gap: 0; padding-block: 8px; color: inherit; border-block-start: 1px solid #f0cf9f; text-decoration: none; font-size: 15px; line-height: 1.5; word-break: keep-all; overflow-wrap: anywhere; }
.slb li a span { text-decoration: underline; text-decoration-color: #d9a563; text-underline-offset: 3px; }
.slb small { font-size: 13px; color: #7a4205; font-weight: 700; }
.slb p { margin: 0; border-block-start: 1px solid #f0cf9f; }
.slb p a { display: inline-flex; align-items: center; min-block-size: 44px; font-size: 14px; font-weight: 700; color: #1f6b4a; }
@media (min-width: 1000px) { .slb { grid-area: sale; margin-block: 10px 0; } .slb ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 20px; } }`;
  document.head.append(css);

  function draw() {
    work();
    cards();
    strip();
    list();
    // 開いたままのページでも、次の始まりか終わりの時刻に出し直す
    const n = Date.now(), ts = [];
    for (const k in S) ts.push(t0(S[k].s), t1(S[k].e));
    const next = Math.min(...ts.filter((x) => x > n));
    if (next - n < 2e9) setTimeout(draw, next - n + 500);
  }
  if (document.readyState === "loading" && !document.querySelector("ul.quick")) document.addEventListener("DOMContentLoaded", draw);
  else draw();
})();
