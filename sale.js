/* 興味のたね: いま開かれているKindleのセールを、期間の間だけ出します。日本時間で見て、終わった物は出しません。 */
(() => {
  "use strict";
  const S = {"afternoon":{"g":"sale","s":"2026-12-22T00:00","e":"2027-01-04T23:59","d":"1月4日（月）","r":"1月1日","u":"https://prtimes.jp/main/html/rd/p/000009310.000001719.html","ul":"講談社の発表","l":["漫画の<wbr>電子版の<wbr>@V@が、<wbr>講談社<wbr>『アフタヌーン』の<wbr>フェアの<wbr>対象です。"],"b":1,"p":"講談社","c":"Kindleセール 1/4まで","us":[["https://dengekionline.com/article/202701/98987","電撃オンラインの記事（1月1日）"]]},"abyss":{"g":"sale","s":"2026-12-30T00:00","e":"2027-01-03T23:59","d":"1月3日（日）","r":"1月1日","u":"https://prtimes.jp/main/html/rd/p/000000672.000109856.html","ul":"竹書房の発表","l":["漫画の<wbr>電子版の<wbr>@V@が、<wbr>竹書房の<wbr>セールの<wbr>対象です。"],"b":1,"p":"竹書房","c":"Kindleセール 1/3まで"},"berubara":{"g":"sale","s":"2026-12-28T00:00","e":"2027-01-05T23:59","d":"1月5日（火）","r":"1月1日","u":"https://news.denfaminicogamer.jp/news/261228h","ul":"電ファミニコゲーマーの記事（12月28日）","l":["漫画の<wbr>電子版の<wbr>@V@が、<wbr>『ベルサイユのばら』の<wbr>セールの<wbr>対象です。"],"b":1,"p":"集英社","c":"Kindleセール 1/5まで"},"haratetsuo":{"g":"sale","s":"2026-12-28T00:00","e":"2027-01-03T23:59","d":"1月3日（日）","r":"1月1日","u":"https://news.denfaminicogamer.jp/news/261228g","ul":"電ファミニコゲーマーの記事（12月28日）","l":["漫画の<wbr>電子版の<wbr>@V@が、<wbr>原哲夫さんの<wbr>作品の<wbr>セールの<wbr>対象です。"],"b":1,"p":"コアミックス","c":"Kindleセール 1/3まで"},"kadokawa":{"g":"sale","s":"2026-12-25T00:00","e":"2027-01-07T23:59","d":"1月7日（木）","r":"1月1日","u":"https://forest.watch.impress.co.jp/docs/bookwatch/sale/2168823.html","ul":"窓の杜の記事（1月1日）","l":["漫画の<wbr>電子版が、<wbr>KADOKAWAの<wbr>セールの<wbr>対象です。","漫画の<wbr>電子版の<wbr>@V@が、<wbr>KADOKAWAの<wbr>セールの<wbr>対象です。","続編の<wbr>『博多編』の<wbr>電子版<wbr>（@V@）が、<wbr>KADOKAWAの<wbr>セールの<wbr>対象です。","続編の<wbr>『鉄鍋の<wbr>ジャン!!2nd』の<wbr>電子版<wbr>（@V@）が、<wbr>KADOKAWAの<wbr>セールの<wbr>対象です。"],"b":1,"p":"KADOKAWA","c":"Kindleセール 1/7まで","us":[["https://manga.watch.impress.co.jp/docs/news/2167991.html","MANGA Watchの記事（12月25日）"],["https://dengekionline.com/article/202701/98987","電撃オンラインの記事（1月1日）"]]},"hayakawa":{"g":"sale","s":"2026-12-25T00:00","e":"2027-01-07T23:59","d":"1月7日（木）","r":"1月1日","u":"https://prtimes.jp/main/html/rd/p/000000065.000073162.html","ul":"早川書房の発表","l":["電子版が、<wbr>早川書房の<wbr>セールの<wbr>対象です。"],"b":1,"p":"早川書房","c":"Kindleセール 1/7まで"},"kindle":{"g":"sale","s":"2026-12-25T00:00","e":"2027-01-07T23:59","d":"1月7日（木）","r":"1月1日","u":"https://manga.watch.impress.co.jp/docs/news/2168079.html","ul":"MANGA Watchの記事（12月25日）","l":["電子版の<wbr>@V@が、<wbr>Kindleの<wbr>年末年始セールの<wbr>対象です。"],"b":1,"c":"Kindleセール 1/7まで"},"matomegai":{"g":"gift","s":"2026-12-11T00:00","e":"2027-01-14T23:59","d":"1月14日（木）","r":"1月1日","u":"https://forest.watch.impress.co.jp/docs/bookwatch/sale/2163867.html","ul":"窓の杜の記事（12月11日）","l":[]},"shueisha":{"g":"gift","s":"2026-12-01T00:00","e":"2027-01-31T23:59","d":"1月31日（日）","r":"12月31日","u":"https://shueisha-mangasai.jp/","ul":"公式サイト","l":["集英社の<wbr>電子版を<wbr>買った<wbr>人は、<wbr>図書カードなどが<wbr>当たる<wbr>「集英社マンガ祭」に<wbr>応募できます。"]},"hatsuuri":{"g":"event","s":"2027-01-03T09:00","e":"2027-01-07T23:59","d":"1月7日（木）","r":"1月1日","u":"https://www.aboutamazon.jp/news/retail/amazon-2027-new-year-sale","ul":"Amazonの発表","l":[]},"kd-haruta":{"g":"sale","s":"2026-12-15T00:00","e":"2027-01-05T10:59","d":"1月5日（火）","r":"1月1日","u":"https://prtimes.jp/main/html/rd/p/000020786.000007006.html","ul":"KADOKAWAの発表","l":["漫画の<wbr>電子版の<wbr>@V@が、<wbr>『ハルタ』の<wbr>セールの<wbr>対象です。","漫画の<wbr>電子版が、<wbr>『ハルタ』の<wbr>セールの<wbr>対象です。"],"b":1,"p":"KADOKAWA","c":"Kindleセール 1/5まで"},"hayakawa-3":{"g":"sale","s":"2027-01-08T00:00","e":"2027-01-21T23:59","d":"1月21日（木）","r":"1月1日","u":"https://prtimes.jp/main/html/rd/p/000000065.000073162.html","ul":"早川書房の発表","l":["新装版の<wbr>電子版が、<wbr>早川書房の<wbr>セールの<wbr>対象です。"],"b":1,"p":"早川書房","c":"Kindleセール 1/21まで"}};
  const W = {"medarisuto":{"afternoon":[0,"1〜3巻"]},"houseki-no-kuni":{"afternoon":[0,"1〜3巻"]},"buruupiriodo":{"afternoon":[0,"1〜2巻"]},"sukippu-to-roofaa":{"afternoon":[0,"1〜2巻"]},"ookiku-furi-kabutte":{"afternoon":[0,"1〜2巻"]},"hisutorie":{"afternoon":[0,"1〜3巻"]},"kiseijuu":{"afternoon":[0,"1〜3巻"]},"vinrando-saga":{"afternoon":[0,"1〜3巻"]},"daauin-jihen":{"afternoon":[0,"1〜3巻"]},"wandansu":{"afternoon":[0,"1〜3巻"]},"nami-yo-kii-tekure":{"afternoon":[0,"1〜3巻"]},"chuu-nomanimani":{"afternoon":[0,"1〜3巻"]},"yokohama-kaidashi-kikou":{"afternoon":[0,"1〜3巻"]},"furajairu":{"afternoon":[0,"1〜3巻"]},"isakku":{"afternoon":[0,"1〜3巻"]},"gatsu-ni-hoe-rannee":{"afternoon":[0,"1〜3巻"]},"ten-no-ketsumyaku":{"afternoon":[0,"1〜2巻"]},"shionno-ou":{"afternoon":[0,"1〜2巻"]},"tenchi-meisatsu":{"afternoon":[0,"1〜2巻"]},"bokuranoyoake":{"afternoon":[0,"1巻"]},"hakkusu":{"afternoon":[0,"1巻"]},"dizainzu":{"afternoon":[0,"1巻"]},"warera-kontakutei":{"afternoon":[0,"全1巻"]},"tengoku-daimakyou":{"afternoon":[0,"1〜3巻",0]},"mushishi":{"afternoon":[0,"1〜3巻",0]},"shidonia-no-kishi":{"afternoon":[0,"1〜3巻",0]},"mugen-no-juunin":{"afternoon":[0,"1〜3巻",0]},"raise-ha-tanin-gaii":{"afternoon":[0,"1〜2巻",0]},"meidoin-abisu":{"abyss":[0,"1〜15巻"]},"berusaiyu-nobara":{"berubara":[0,"全14巻"]},"hana-no-keiji-kumo-nokanatani":{"haratetsuo":[0,"1〜3巻"]},"isekai-ojisan":{"kadokawa":[0,"",0]},"reiwa-no-dara-san":{"kadokawa":[0,"",0]},"tonarinosekikun":{"kadokawa":[1,"全10巻"]},"keroro-gunsou":{"kadokawa":[1,"1〜3巻"]},"eiga-daisuki-ponpo-san":{"kadokawa":[1,"1巻"]},"bungou-sutoreidoggusu":{"kadokawa":[1,"1〜3巻"]},"angorumoa-genkou-kassen-ki":{"kadokawa":[2,"1〜3巻"]},"tetsunabe-no-jan":{"kadokawa":[3,"1〜3巻"]},"heterogenia-ringisuteiko":{"kadokawa":[1,"1〜2巻",1]},"boku-no-tsuma-ha-kanjou-ganai":{"kadokawa":[1,"1〜2巻",1]},"doushi-shoujo-yo-kanawo-ute":{"hayakawa":0},"andoromeda-byougentai":{"hayakawa":0},"yonaka-ni-inu-ni-oko-tta-kimyou-na-jiken":{"hayakawa":0},"tokino-musume":{"hayakawa":0},"soromon-no-yubiwa":{"hayakawa":0},"hotto-zoon":{"hayakawa":0},"supuun-to-genso-shuuki-omote":{"hayakawa":0},"sapiensu-zenshi":{"kindle":[0,"上下合本版"]},"fushigino-kuni-no-baado":{"kd-haruta":[0,"1〜14巻"]},"hon-nara-uru-hodo":{"kd-haruta":[0,"1〜3巻"]},"aoi-horusu-no-hitomi-dansou-no-joou-no-m":{"kd-haruta":[0,"全9巻"]},"usuzumi-no-hate":{"kd-haruta":1},"arujaanon-ni-hanataba-wo":{"hayakawa-3":0}};
  const M = {"shueisha":"berusaiyu-nobara hana-no-keiji-kumo-nokanatani maruko-jiyuukenkyuu moshimo-momotarou-macho kochira-katsushikaku-kameari-kouenmae-ha maruko-manner bokuno-doubutsuen-nikki shounen-ashibe ryousan-konchuu ryousan-seibutsu hyakujuu-gattai inubaka kappa-no-kaikata shiratamakun ryousan-chikyuu denki-next-rachel-carson kyouryuudaikikou ryousan-kyouryuu kanata-no-asutora chikyuugai-shounenshoujo hijiri-toushi-hoshiya ryousan-uchuu kamigami-no-sanrei dr-dmat m8-emueito tsunami-tsunami toukyoudai-kouzui kumo-no-ou ryousan-kishou yomanakattara-choukiken rajieeshonhausu dr-eggs-dokutaaeggusu shrink-seishinkai-yowai mesu-yo-kagayake yodakano-kataomoi maruko-tomodachi ryousan-jintai jintai-rescue denki-next-kitasato tooki-rakujitsu dr-stone tennen-kokekkoo densha-de-iko-u chizu-to-kobushi ryousan-chiri ryousan-chizu faindaa-kyouto-jogakuin-monogatari chibimaru-ko-chan maruko-shunkashuutou ryousan-edo raamen-akaneko sarariiman-kintarou gokusen kabushikigaisha-majirumie real-clothes ryousan-sangyou doro-kei burakkunaitopareedo isshokenmei-hajime-kun shinsotsu-nanafushigi shuueisha-gakushuu-manga-nippon-no-rekis nige-jouzu-no-wakagimi rurouni-kenshin goorudenkamui jin-hitoshi gunjou-senki-gunjoosenki ashigaaru gintama sengoku-beesubooru sai-ou-no-tate sengoku-hime kimetsu-no-yaiba denki-next-tsuda-umeko ryousan-nihonshi denki-sengoku uratarou surooraifu-ieyasu kingudamu gakushuu-manga-sekai-no-denki-next-ejiso garireo-garirei-soredemo-chikyuu-ha-ugok ado-asutora-sukipio-to-hannibaruu houshin-engi-fujisaki-ryuu aka-ryuuou tenchi-wo-kurau sebek-chan gakushuu-manga-sekai-no-rekishi-shuueish shin-eikou-naki-tensai-tachi maruko-kakezan-warizan maruko-bunsuu-shousuu maruko-keisanryoku ryosan-kakezan hikaru-no-go kokoha-imaka-ra-rinri-desu angou-gakuen-noiroha liar-game one-outs yuu-gi-ou monono-ho shadoohausu souchou-shihatsu-no-sappuukei haipaainfureeshon kansayaku-nozaki-shuuhei yoru-nige-ya-honpo kamo-no-negi-niha-doku-gaaru death-note gingaeiyuudensetsu mashle ryousan-kuni-no-shikumi maruko-okane denki-next-shibusawa sutando-up-sutaato raikansuroopu-bouken-hoken dr-suranpu majingaa-z youtube-kyoshitsu 87clockers 01-zero-one algo manten-gettoshiriizu-chibimaru-ko-channo akane-hanashi bakuman yuukoku-no-moriaatei shoohashooten makumusubi kodomonoomocha maruko-sakubun maruko-happyou maruko-yojijukugo maruko-kanyouku maruko-keigo maruko-kanji-tsukaiwake maruko-gogen maruko-bunpou maruko-hyougen maruko-nandoku maruko-dokusho-kansoubun roozenmeiden akebi-chan-no-sailor-fuku gekidou maruko-kanji manten-gettoshiriizu-chibimaru-ko-channo-2 manten-gettoshiriizu-chibimaru-ko-channo-3 gyagumanga-hiyori chibimaru-ko-channo-koten-kyoushitsu ankoku-shinwa shootosongu maruko-haiku maruko-shougakusei-eigo kono-oto-tomare futsuuno-keion-bu hibi-rokku swan-hakuchou arabesuku aozora-eeru shuukan-hajimeteno-hatsune-miku kakukakushikajika rukkubakku hidari-kikino-eren hachimitsu-to-kuroobaa kishibe-rohan-ruuvuru-he-iku hetappimanga-kenkyuusho-r jiverunii-no-shokutaku gimikku futatsuboshi haikyuu slam-dunk kyaputen-tsubasa kuroko-no-basuke kaze-ga-tsuyoku-fui-teiru hi-no-maru-sumou tenisu-no-oujisama rabuoorupuree ao-no-hako kyaputen-chibaakio aishiirudo-21 rookies riaru-inoue-takehiko eesu-wonerae atakku-no-1 hoissuru dorafutokingu raijinguinpakuto eikou-naki-tensai-tachi bungo-bungo daiyamondo-no-kouzai boukyaku-batterii midorino-makibaoo samurai-jaiantsu sankyuupitchi kirishima-bukatsu-yamerutteyo chia-danshi hyakuhachi ginga-no-waarudokappu kokou-no-nin captain-tsubasa-soccer-kyoushitsu catenaccio yongun-kun evil-heart kyaputen-tsubasa-road-to-2002 keppeki-danshi-aoyama-kun supinamarada football-hodo-suteki midoriyamakoukou shakunetsu-no-takkyuu-musume raifuru-izu-byuuteifuru bungo-unreal kaichuu kaze-no-jin grand-slam baruserona-no-taiyou furudoramu monaco-no-sora-he yayoi-no-oozora yuizaki-san-ha-nageru rin-to-chia pureibooru-2 yamashita-tarou-kun asutoro-kyuudan yoroshiku-mekadokku toruko-de-watashi-mo-kangae-ta one-piece kikyuu-ni-notte-go-shuukan denki-next-nakamura-tetsu nipongo yumeiro-pateishieeru karei-naru-shokutaku tonkatsu-dj-age-tarou oishii-kankei edo-mae-sushi-shokunin-kirarano-shigoto ippon-houchou-mantarou houchou-nin-ajihei fuwa-recipe yankii-kun-to-kagaku-gohan tamata mogusasan kenshuui-nana-ko ousama-no-shitate-ya beshari-kurashi umi-no-mie-ru-rihatsuten masukareedo-hoteru maruko-shigoto mama-ha-tenparisuto papa-told-me go-kinjo-monogatari spy-x-family mikazuki maruko-seiri-seiton maruko-benkyouhou maruko-jikan maruko-tezukuri hottoman paji musuko-gakawaikute-shikata-ganai-mazoku kajitetsu-ouji basuruumu-no-pepen madannoichi ginga-nagareboshi-gin kentouria toriko hunter-x-hunter terafoomaazu kin-niku-man faiapanchi kaijuuhachigou kagurabachi wanpanman naruto bleach yuu-yuu-hakusho aonoekusoshisuto burakkukuroobaa kemonojihen jigoku-raku andeddoanrakku choujin-x marijjitokishin gokurakugai kiruao nuenoonmyouji youchien-wars shinobigoto jujutsu-kaisen chainsaw-man dandadan sakamoto-days boku-no-hero-academia kuuronjienerikkuromansu hitokui-manshon-to-ooya-no-mezon iteihaasa hachimitsuto-kuroobaa ansatsu-kyoushitsu machida-kunno-sekai sorawokakeruyodaka ruridoragon sket-dance koori-no-jouheki boku-raha-mahou-shounen koukousei-kazoku nana kiminitodoke koukou-debyuu kiyokuyawaku ore-monogatari kyouha-kaisha-yasumi-masu hibi-chouchou koudaikenohitobito tsubakichou-ronriipuranetto omoi-omowa-re-furi-furare kie-ta-hatsukoi seihantainakimitoboku taiyou-yorimo-mabushii-hoshi hanayoridango aoharaido orange kaguya-sama-ha-koku-rasetai ao-no-furaggu sutorobo-ejji kubosanhamobuwoyurusanai samuwanherutsu okaeri-suiheisen shiwa himoutoumaruchan puraido hachiwandaibaa sayonara-minisukaato talent pureibooru shoku-geki-no-sooma uma-musume-shindereragurei pppppp guriinguriinguriinzu se-sujiwo-pin-to ban-ou doggusureddo oshi-no-ko yakusoku-no-nebaarando takopii-no-genzai zekkyou-gakkyuu fantomubasutaazu kamo-no-hashi-ron-no-kindan-suiri koukoku-no-shugosha inosan kisekae-yuka-chan animaru-yokochou yuukan-kurabu beruze-babu boku-to-roboko chou-jun-chou-jou-senpai isobe-iso-bee-monogatari himesama-goumon-no-jikan-desu uitchiuotchi hakaishin-magu-chan sachi-roku sayonara-eri tamakitoamane kakuriyomonogatari kuro-souma ouritsu-mahou-gakuen juujika-no-majutsushi meruhenkuraun helvetica-herubechika van-herushingu-darkness-blood tokyo-ghoul tokyo-ghoul-re kamen-teiichaa koukou-tekken-den-tafu samuraisorujaa zetman nejimaki-kagyuu batouuki osu-karate-bu cuffs-kizu-darakeno-chizu kenjuushin tough-tafu shirayukihime-to-7-nin-no-shuujin stray-edge soul dageki-tenshi-ruri hamatora pankugan masura-ou moto-yan double-decker-dagu-kiriru all-you-need-is-kill gokukoku-no-brynhildr bokuno-marii desutoroi-ando-reboryuushon ashita-dorobou shin-sakura-taisen-the-comic majin-saaga tiger-bunny-2-the-comic waruboro itsukano-mein haisukuuru-jingi purimakkusu 100-kanojo noa-senpai-hatomodachi osananananajimi sayonara-boku-no-aidoru yamero-suki-ninatteshimau kimi-to-100-kaime-no-koi nineteen-19 ren-ai-daikou watashino-okita-kun tsurenai-hodo-aokute yuzukawa-san joyuu-meshi mada-iki-teru meteru-no-kimochi mirai-no-musuko genikasuri nozomi-uitchiizu nononono bb-fish mongureru kauntakku joshiana-damashii dokkan hou-no-niwa bouryoku-no-miyako boku-imasuyo purachinaendo jankettobanku uso-kui kako-to-nise-tantei satsujin-muzai sinfinity perfect-twin makaze-ga-fuku yokoku-han-the-copycat yokohamasen-dopperugengaa kuni-ga-moe-ru sidooh-shidou hakaiou bakumatsu-guren-tai hana-to-shura yoake-ato-no-shizu paapuru-shikibu shiregyaru inu-no-juusu-ya-san smh-shimatsu-sho-no-hoshi saikuropusu-shoujo-saipu za-samurai shiritsu-t-joshigakuen haraharadokidoki tatsuki-to-tamaki toridorikotori himitsu-sentai-momoidaa heisei-policemen merii-chanto-hitsuji watashiha-kyawawawa isekai-hiroyuki shikeishuu-042 skyhigh-manga youjo-densetsu y-shi-no-rinjin yuugai-toshi gyaruamidabutsu risoukyou-joshi-zukan samaagoosuto dokoyori-mo-tooi-basho dragon-ball"};
  const T = {"kindle":"Kindleの<wbr>年末年始セール","kadokawa":"KADOKAWAの<wbr>漫画と<wbr>ライトノベルの<wbr>セール","hatsuuri":"Amazonの<wbr>初売り","matomegai":"Kindleの<wbr>まとめ買いで<wbr>ポイントが<wbr>付く","shueisha":"集英社の<wbr>電子版を<wbr>買うと、<wbr>プレゼントに<wbr>応募できる"};
  const N = {"となりの関くん":"tonarinosekikun","映画大好きポンポさん":"eiga-daisuki-ponpo-san","メダリスト":"medarisuto","おおきく振りかぶって":"ookiku-furi-kabutte","宙のまにまに":"chuu-nomanimani","ぼくらのよあけ":"bokuranoyoake","ベルサイユのばら":"berusaiyu-nobara","異世界おじさん":"isekai-ojisan","文豪ストレイドッグス":"bungou-sutoreidoggusu","アンゴルモア 元寇合戦記":"angorumoa-genkou-kassen-ki","鉄鍋のジャン!":"tetsunabe-no-jan","僕の妻は感情がない":"boku-no-tsuma-ha-kanjou-ganai","宝石の国":"houseki-no-kuni","ブルーピリオド":"buruupiriodo","スキップとローファー":"sukippu-to-roofaa","寄生獣":"kiseijuu","ダーウィン事変":"daauin-jihen","ワンダンス":"wandansu","ヨコハマ買い出し紀行":"yokohama-kaidashi-kikou","しおんの王":"shionno-ou","蟲師":"mushishi","ケロロ軍曹":"keroro-gunsou","ふしぎの国のバード":"fushigino-kuni-no-baado","花の慶次 -雲のかなたに-":"hana-no-keiji-kumo-nokanatani","アルジャーノンに花束を":"arujaanon-ni-hanataba-wo","ヘテロゲニア リンギスティコ 〜異種族言語学入門〜":"heterogenia-ringisuteiko","同志少女よ、敵を撃て":"doushi-shoujo-yo-kanawo-ute","アンドロメダ病原体":"andoromeda-byougentai","夜中に犬に起こった奇妙な事件":"yonaka-ni-inu-ni-oko-tta-kimyou-na-jiken","ソロモンの指環":"soromon-no-yubiwa","ホット・ゾーン":"hotto-zoon","本なら売るほど":"hon-nara-uru-hodo","碧いホルスの瞳 -男装の女王の物語-":"aoi-horusu-no-hitomi-dansou-no-joou-no-m","ウスズミの果て":"usuzumi-no-hate","フラジャイル":"furajairu","イサック":"isakku","天の血脈":"ten-no-ketsumyaku","天地明察":"tenchi-meisatsu","ハックス!":"hakkusu","ディザインズ":"dizainzu","我らコンタクティ":"warera-kontakutei","令和のダラさん":"reiwa-no-dara-san","ヒストリエ":"hisutorie","ヴィンランド・サガ":"vinrando-saga","波よ聞いてくれ":"nami-yo-kii-tekure","天国大魔境":"tengoku-daimakyou","シドニアの騎士":"shidonia-no-kishi","無限の住人":"mugen-no-juunin","来世は他人がいい":"raise-ha-tanin-gaii","時の娘":"tokino-musume","スプーンと元素周期表":"supuun-to-genso-shuuki-omote","サピエンス全史":"sapiensu-zenshi","月に吠えらんねえ":"gatsu-ni-hoe-rannee","メイドインアビス":"meidoin-abisu"};
  const X = "dragon-ball".split(" ");
  const t0 = (x) => Date.parse(x + "+09:00"), t1 = (x) => t0(x) + 60000;
  const on = (k) => { const n = Date.now(); return n >= t0(S[k].s) && n < t1(S[k].e); };
  const today = (n = 0) => new Date(Date.now() + 32400000 + n * 86400000).toISOString().slice(0, 10);
  const until = (k) => { const e = S[k].e.slice(0, 10), w = e === today() ? "きょう" : e === today(1) ? "あす" : ""; return (w ? w + "（" + S[k].d.replace(/（.*/, "") + "）" : S[k].d) + "まで"; };
  const slugOf = (h) => (/^\/work\/([^/#?]+)\//.exec(h) || [])[1];
  for (const k in M) for (const s of M[k].split(" ")) (W[s] = W[s] || {})[k] = 0;
  const keys = (s) => Object.keys(W[s] || {}).filter(on).sort((a, b) => (S[b].g === "free") - (S[a].g === "free"));
  const line = (k, s) => { const x = W[s][k]; return Array.isArray(x) ? S[k].l[x[0]].replace("@V@", x[1]) : S[k].l[x]; };
  const link = (u, t) => `<a href="${u}" rel="noopener">${t}</a>`;
  const more = '<a href="/sale/">ほかのセール</a>';
  // b: 電子書籍のお店の企画（値引きと、無料お試し版）。色つきの箱に、Kindle のボタンと一緒に出す
  const isBox = (k) => !!S[k].b || S[k].g === "game";
  const HEAD = { sale: "Kindleセール中", free: "期間限定で無料", game: "ダウンロード版セール中" }, NAME = { free: "期間限定の無料", gift: "プレゼント" };
  const boxHtml = (ks, s) => ks.map((k) => `<p class="sl-h"><b${S[k].g === "free" ? ' class="f"' : ""}>${HEAD[S[k].g]}</b><span>${until(k)}</span></p><p>${line(k, s)}</p>`).join("");
  // 出どころの名前が同じ時は、出版社か、無料・値引きを付けて見分ける
  const srcOf = (k, s) => { const x = W[s][k]; return Array.isArray(x) && x.length > 2 ? S[k].us[x[2]] : [S[k].u, S[k].ul]; };
  const srcName = (ks, k, s) => { const [u, ul] = srcOf(k, s), o = ks.filter((x) => srcOf(x, s)[1] === ul && srcOf(x, s)[0] !== u); return ul + (!o.length ? "" : o.every((x) => S[x].p !== S[k].p) && S[k].p ? `（${S[k].p}）` : S[k].g === "free" ? "（無料）" : "（値引き）"); };
  const srcHtml = (ks, s) => (ks.some((k) => S[k].b) ? "<p class=\"sl-n\">Kindleでは、<wbr>巻と<wbr>終わる日が<wbr>ちがう<wbr>ことが<wbr>あります。<wbr>値段は、<wbr>Amazonの<wbr>ページで<wbr>確かめて<wbr>ください。</p>" : "")
    + `<p class="sl-s">${[...new Map(ks.map((k) => [srcOf(k, s)[0], link(srcOf(k, s)[0], srcName(ks, k, s))])).values()].join("")}${more}<span>${[...new Set(ks.map((k) => S[k].r))].join("と")}に確認</span></p>`;
  const restHtml = (ks, s, note) => ks.map((k) => `<p class="sl-f"><b>${NAME[S[k].g]}</b>${line(k, s)}${note && S[k].n || ""}<span class="nw">${until(k)}</span>です。 ${link(S[k].u, S[k].ul)}</p>`).join("");

  // トップの小窓から使う（作品のページの名前 → 中身。セールが無ければ空）
  // an: true ならアニメの配信だけ、false なら本やゲームだけ
  window.kyomiSale = (s, note = true, an) => {
    const ks = keys(s).filter((k) => an === undefined || !!S[k].a === an), a = ks.filter(isBox), b = ks.filter((k) => !isBox(k));
    return { box: a.length ? boxHtml(a, s) : "", kindle: a.some((k) => S[k].b), src: a.length ? srcHtml(a, s) : "", rest: restHtml(b, s, note) };
  };

  // ★（トップページのお気に入りと同じ物）。この端末の中だけに残る
  const KEY = "kyomi-marks", FORM = /（[^（）・]{0,10}(?:漫画|アニメ|ドラマ|映画|小説)[^（）・]{0,8}）$/;
  const marks = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return { ...o, fav: o.fav || [], done: o.done || [] }; } catch (e) { return { fav: [], done: [] }; } };
  const base = (n) => n.replace(FORM, "").trim();
  function star(box) {
    const kd = box.querySelector(".kdl[data-n]");
    if (!kd || box.querySelector(".sl-b")) return;
    const n = kd.dataset.n, has = () => marks().fav.some((x) => base(x) === base(n));
    const p = document.createElement("p");
    p.className = "sl-b";
    p.innerHTML = '<button type="button"><span aria-hidden="true">★</span><span></span></button><small></small>';
    const b = p.firstChild, show = () => { const h = has(); b.setAttribute("aria-pressed", String(h)); b.lastChild.textContent = h ? "お気に入りに入れました" : "お気に入りに入れる"; p.lastChild.innerHTML = "Kindleの<wbr>セールに<wbr>入ると、<wbr>" + (h ? '<a href="/">トップページ</a>' : "トップページ") + "の<wbr>上に<wbr>出ます"; };
    b.addEventListener("click", () => { const o = marks(); o.fav = has() ? o.fav.filter((x) => base(x) !== base(n)) : [...o.fav, n]; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 保存できない設定 */ } show(); });
    show();
    const q = [...box.querySelectorAll(".go")].filter((x) => !x.closest("nav")).pop();
    (box.querySelector(".adline") || q.closest(".sl") || q).insertAdjacentElement(box.querySelector(".adline") ? "beforebegin" : "afterend", p);
  }

  function work() {
    const s = slugOf(location.pathname), box = s && document.querySelector("section.gobox");
    if (!box) return;
    let kd = box.querySelector(".kdl");
    const first = box.querySelector(".go:not(.kdl)");
    // 前に出した分をかたづけてから、出し直す
    if (kd && kd.dataset.x) { kd.remove(); kd = null; }
    if (kd && kd.closest(".sl")) { first.after(kd); kd.querySelectorAll("a").forEach((a) => a.classList.remove("ab")); }
    box.querySelectorAll(".sl, .sl-f").forEach((x) => x.remove());
    const r = window.kyomiSale(s, !box.querySelector(".sv"));
    if (r.box) {
      const d = document.createElement("div");
      d.className = "sl";
      d.innerHTML = r.box + r.src;
      if (!kd && r.kindle) { // 図鑑などの本は、電子版があると分かった間だけボタンを作る
        const a = first && first.querySelector('a[href*="i=stripbooks"]');
        if (a) { kd = document.createElement("p"); kd.className = "go kdl"; kd.dataset.x = "1"; kd.innerHTML = `<a rel="sponsored noopener">Kindle版を探す<small>（広告）</small></a>`; kd.firstChild.href = a.getAttribute("href").replace("i=stripbooks", "i=digital-text"); }
      }
      if (kd && r.kindle) { kd.querySelectorAll("a").forEach((a) => a.classList.add("ab")); d.insertBefore(kd, d.querySelector(".sl-n, .sl-s")); }
      box.querySelector("h2").after(d);
    }
    if (r.rest) {
      const g = [...box.querySelectorAll(".go")].filter((x) => !x.closest(".sl, nav")).pop() || first;
      g.insertAdjacentHTML("afterend", r.rest);
    }
    star(box);
  }

  // 一覧のカードの短い札
  function cards() {
    document.querySelectorAll(".slt").forEach((x) => x.remove());
    document.querySelectorAll('.rel-works li > a[href^="/work/"], .works .w h3 a[href^="/work/"]').forEach((a) => {
      const h = a.closest("h3"), kd = (h ? h.parentNode.querySelector(".kd") : a.querySelector(".meta"))?.textContent || "";
      // 同じ作品でも、本のセールはアニメや映画のカードに付けない。アニメの無料配信は、アニメのカードにだけ付ける
      const k = keys(slugOf(a.getAttribute("href"))).find((x) => S[x].c && (S[x].a ? /^アニメ/ : /^(?!アニメ|映画|ドラマ|番組)/).test(kd));
      if (!k) return;
      const e = document.createElement("span");
      e.className = "slt";
      e.textContent = S[k].c;
      if (h) h.after(e); else (a.querySelector("strong") || a).after(e);
    });
  }

  // トップの段。1〜2行だけにして、学年をえらぶ所を最初の画面に残す（2026-12-31）。お気に入りの作品がセールに入ったときだけ、その行を上に足す
  function strip() {
    const q = document.querySelector("ul.quick");
    document.querySelectorAll(".slb").forEach((x) => x.remove());
    const ks = Object.keys(T).filter(on);
    if (!q || !ks.length) return;
    const live = (b) => N[b] && !X.includes(N[b]) && keys(N[b]).some((k) => S[k].g !== "gift"), all = Object.keys(N).filter(live), nm = (b) => `『${b.replace(/（.*?）/g, "")}』`;
    const my = [...new Set(marks().fav.map(base))].filter(live), pick = all.map(nm).reduce((a, x) => (a.length < 3 && (!a.length || (a.join("") + x).length < 17) ? [...a, x] : a), []);
    q.insertAdjacentHTML("afterend", `<section class="slb" aria-label="いまのKindleセール">`
      + (my.length ? `<a class="fa" href="/sale/#mark"><b aria-hidden="true">★</b>お気に入りの<wbr>作品が、<wbr>いま<wbr>Kindleで<wbr>セール中です：${my.slice(0, 3).map(nm).join("<wbr>")}${my.length > 3 ? `ほか${my.length - 3}作品` : ""}</a>` : "")
      + `<a class="slb-a" href="/sale/"><span class="slb-h">いまの<wbr>Kindleセール${all.length ? `<span><b>${all.length}</b>作品</span>` : ""}</span><small>${all.length ? pick.join("<wbr>") + (all.length > pick.length ? "など" : "") : T[ks[0]] + "、<wbr>" + until(ks[0])}</small><span class="slb-m">見る</span></a></section>`);
    document.querySelector(".slb").hidden = q.hidden; // 検索しているときは出さない
  }

  // 漫画のおすすめ一覧に、読み放題の案内を1つだけ。はじめの段（広告の説明がある所）のすぐ後ろ
  const PLUS = "https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=kyominotane-22";
  function plus() {
    const a = PLUS && /^\/pick\/[\w-]+-manga\/$/.test(location.pathname) && document.querySelector("main .adline")?.closest("section");
    if (a && !document.querySelector(".slp")) a.insertAdjacentHTML("afterend", `<section class="rel slp"><h2>漫画を読み放題で読む</h2><p>Kindle+<wbr>（前の名前は<wbr><span>Kindle Unlimited</span>）は、<wbr>毎月<wbr>決まった<wbr>料金で、<wbr>対象の<wbr>本と<wbr>漫画を<wbr>読める<wbr>Amazonの<wbr>サービスです。<wbr>対象の<wbr>作品は<wbr>入れかわるので、<wbr>読みたい<wbr>漫画が<wbr>入っているかを<wbr>先に<wbr>見てください。<wbr>申し込むと<wbr>自動で<wbr>続き、<wbr>やめるときは<wbr>手続きが<wbr>いります。</p><p class="go"><a class="ab" href="${PLUS}" rel="sponsored noopener">Kindle+の<wbr>案内を<wbr>見る<small>（広告）</small></a></p></section>`);
  }

  // スマホの Amazon のアプリでは Kindle 本を買えない（iPhone も Android も）。サイトからアプリを開かせないことはできず、
  // 自動で切りかえるページは Amazon の決まりで使えないので、押したら、ブラウザで開くやり方をその場に出す（2026-12-31）
  const UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.maxTouchPoints > 1 && !/Android|Windows|CrOS|Linux/.test(UA));
  // ほかのアプリの中のブラウザ（LINE、X、Instagram など）には、タブが無い。先に、いつものブラウザで開いてもらう
  const LINE = /\bLine\//.test(UA), INAPP = LINE || /Instagram|FBA[NV]|FB_IAB|Twitter|GSA\/|YJApp|MicroMessenger|KAKAOTALK|BytedanceWebview|musical_ly|; wv\)/.test(UA) || (IOS && !/Safari\//.test(UA));
  const KW = "kyomi-amazon-web", SAFARI = IOS && !INAPP && /Version\/.*Safari\//.test(UA) && !/CriOS|FxiOS|EdgiOS/.test(UA), PHONE = IOS || /Android/.test(UA);
  const TAB = SAFARI ? "新規タブで開く" : "新しいタブで開く", BR = IOS ? "Safari" : "Chrome", OUT = IOS ? "SafariかChromeで" : "Chromeなどの<wbr>ブラウザで";
  // この端末では押すとブラウザのまま開く（アプリが入っていない）と分かったら覚えて、次からは案内を出さない
  const web = (v) => { try { if (v === undefined) return localStorage.getItem(KW) === "1"; if (v) localStorage.setItem(KW, "1"); else localStorage.removeItem(KW); } catch (e) { /* 保存できない設定 */ } return false; };
  let gone = null; // いま押して開いたボタン。ページが切りかわればブラウザ、画面がかくれただけならアプリ
  addEventListener("pagehide", () => { if (gone) web(true); gone = null; });
  document.addEventListener("visibilitychange", () => { if (document.hidden || !gone) return; const a = gone; gone = null; web(false); if (!a.closest(".kp")) how(a); });
  function how(a) {
    document.querySelector(".kp")?.remove();
    const d = document.createElement("div"), at = a.closest(".bk") || a.closest("p, li") || a, b = document.createElement("a"), here = new URL(location.href);
    here.searchParams.set("openExternalBrowser", "1"); // LINE の公式の決まり。この印を付けた住所は、LINE の外のブラウザで開く
    d.className = "kp"; d.tabIndex = -1; d.setAttribute("role", "group"); d.setAttribute("aria-labelledby", "kp-t");
    const J = a.href.includes("/hz/signup"), BUY = J ? "申し込めます" : "買えます"; // 読み放題は、買うのではなく申し込む
    const no = `<p class="kp-t" id="kp-t">Amazonの<wbr>アプリでは、<wbr>${J ? "申し込めない<wbr>ことが<wbr>あります" : "Kindle本を<wbr>買えません"}</p>`, end = `<p class="kp-x"><button type="button">とじる</button></p>`;
    d.innerHTML = INAPP
      ? `${no}<p>この<wbr>ページを、<wbr>いつもの<wbr>ブラウザで<wbr>開くと<wbr>${BUY}。</p><ol>`
        + (LINE ? `<li>下の<wbr>ボタンを<wbr>押す<span class="kp-a"><a href="${here.pathname + here.search}">いつもの<wbr>ブラウザで<wbr>開く</a></span></li>`
          : `<li>この<wbr>アプリの<wbr>メニュー<wbr><span class="kp-i">（「…」や</span><wbr>共有の<wbr>マーク）から、<wbr><span class="kp-i"><b>「ブラウザで<wbr>開く」</b>か</span><wbr><span class="kp-i"><b>「${BR}で<wbr>開く」</b>を</span><wbr>えらぶ<span class="kp-m" aria-hidden="true"><i>${BR}で開く</i><i></i></span></li>`)
        + `<li>開いた<wbr>ページで、<wbr>もう一度<wbr>Kindleの<wbr>ボタンを<wbr>押す</li></ol><p class="kp-f">Amazonの<wbr>アプリを<wbr>入れて<wbr>いない<wbr>ときは、<wbr>ここからでも<wbr>${BUY}。</p><p class="kp-a kp-b"></p>${end}`
      : `${no}<p>次のように<wbr>開くと、<wbr>ブラウザで<wbr>${BUY}。</p>`
        + `<ol><li>下の<wbr>ボタンを、<wbr>指で<wbr>長押しする<span class="kp-a kp-b"><svg viewBox="0 0 32 40" aria-hidden="true"><path d="M11 23V6.500a3 3 0 0 1 6 0V18l8.600 2.200a4 4 0 0 1 2.900 4.500l-1.300 8.300a6 6 0 0 1-5.900 5h-6a6 6 0 0 1-5-2.700L3.900 26.500a2.500 2.500 0 0 1 3.800-3.200z"/></svg></span></li>`
        + `<li>出てきた<wbr>一覧の<wbr><span class="kp-i"><b>「${TAB}」</b>を<wbr>えらぶ</span><span class="kp-m" aria-hidden="true"><i>${TAB}</i><i></i></span></li>`
        + (SAFARI ? "" : `<li>画面の<wbr>${/iPhone.*CriOS/.test(UA) ? "下" : "はし"}に<wbr>ある、<wbr>数字の<wbr>入った<wbr><span class="kp-i">四角<span class="kp-n" aria-hidden="true">2</span>を</span><wbr>押して、<wbr>Amazonの<wbr>ページに<wbr>うつる</li>`)
        + `</ol><p class="kp-f"><span class="kp-i"><span class="kp-i">「${TAB}」が</span><wbr>出ない<wbr>ときは、<wbr>この<wbr>ページを<wbr>${OUT}<wbr>開いて<wbr>から、<wbr>もう一度<wbr>押して<wbr>ください。</span><wbr><span class="kp-i">Amazonの<wbr>アプリを<wbr>入れて<wbr>いない<wbr>ときは、<wbr>ボタンを<wbr>ふつうに<wbr>押しても<wbr>開きます。</span></p>${end}`;
    b.href = a.getAttribute("href"); b.rel = "sponsored noopener"; b.innerHTML = a.innerHTML; if (a.target) b.target = a.target;
    d.querySelector(".kp-b").prepend(b);
    d.querySelector("button").addEventListener("click", () => { d.remove(); a.focus({ preventScroll: true }); });
    if (at.matches("li")) at.append(d); else at.after(d);
    d.focus({ preventScroll: true });
    d.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  // まとめのページには、押す前から見える所にも一言出す（競合の「きんどう」のやり方）。パソコンと、アプリが入っていないと分かった端末には出さない
  const SL = document.getElementById("sl-list");
  if (SL && PHONE && !web()) SL.insertAdjacentHTML("beforebegin", `<p class="kp-l"><b>スマホで<wbr>Kindle本を<wbr>買うとき</b>Amazonの<wbr>アプリでは<wbr>買えません。<wbr><span class="kp-i">${INAPP ? `この<wbr>ページを<wbr>${OUT}<wbr>開いてから、<wbr>ボタンを<wbr>押して<wbr>ください。` : `ボタンを<wbr>長押しして、<wbr><span class="kp-i">「${TAB}」を</span><wbr>えらんで<wbr>ください。`}</span></p>`);
  if (PHONE) document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a || !/amazon\.co\.jp\/(?:s\?.*digital-text|kindle-dbs\/|b\?node=)/.test(a.href)) return;
    if (a.closest(".kp") || web()) { gone = a.target ? null : a; return; } // 別のタブで開く形は、見分けられないので覚えない
    e.preventDefault();
    how(a);
  });

  const css = document.createElement("style");
  css.textContent = `
.sl { background: #fdf1e0; border: 1px solid #f0cf9f; border-radius: 8px; padding: 10px 12px 6px; margin-block-end: 10px; }
.sl p { margin: 0 0 4px; word-break: keep-all; overflow-wrap: anywhere; }
.sl-h { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 10px; font-weight: 700; }
.sl-h b { background: #a8521a; color: #fff; border-radius: 4px; padding: 0 8px; font-size: .8125rem; line-height: 1.7; }
.sl-h b.f { background: #1f6b4a; }
.sl p.sl-n { font-size: .8125rem; color: #5f5f5f; line-height: 1.6; }
.sl p.sl-s { display: flex; flex-wrap: wrap; align-items: center; gap: 0 14px; font-size: .8125rem; color: #5f5f5f; margin: 0; }
.sl-s a { display: inline-flex; align-items: center; min-block-size: 40px; }
.sl-f { margin: 4px 0 8px; font-size: .9375rem; line-height: 1.7; word-break: keep-all; overflow-wrap: anywhere; }
.sl-f b { display: inline-block; border: 1px solid #1f6b4a; color: #1f6b4a; border-radius: 4px; padding: 0 6px; margin-inline-end: 6px; font-size: .75rem; line-height: 1.7; }
.sl-b { display: flex; flex-wrap: wrap; align-items: center; gap: 0 10px; margin: 0 0 6px; }
.sl-b button { min-block-size: 44px; padding: 0 4px 0 0; border: 0; background: none; color: #5f5f5f; font: inherit; font-size: .875rem; cursor: pointer; }
.sl-b button > :first-child { margin-inline-end: 6px; font-size: 1.125rem; color: #b9b2a3; }
.sl-b button > :last-child { text-decoration: underline; text-underline-offset: 3px; }
.sl-b button[aria-pressed="true"] > :first-child { color: #c46a00; }
.sl-b small { font-size: .8125rem; color: #5f5f5f; word-break: keep-all; overflow-wrap: anywhere; }
.slt { display: block; justify-self: start; inline-size: fit-content; background: #fdf1e0; color: #7a4205; border-radius: 4px; padding: 0 7px; font-size: .75rem; font-weight: 700; line-height: 1.8; }
.slp p { word-break: keep-all; overflow-wrap: anywhere; }
.slp p > span { white-space: nowrap; }
.kp { flex: 1 1 100%; grid-column: 1 / -1; box-sizing: border-box; margin: 8px 0 12px; padding: 14px 14px 4px; background: #fff; border: 2px solid #1f6b4a; border-radius: 10px; color: #333; font-size: .9375rem; font-weight: 400; line-height: 1.7; word-break: keep-all; overflow-wrap: anywhere; }
.kp:focus { outline: none; }
.kp p { margin: 0; }
.kp .kp-t { font-size: 1.0625rem; font-weight: 700; line-height: 1.5; }
.kp ol { list-style: none; counter-reset: kp; display: grid; gap: 14px; margin: 12px 0; padding: 0; }
.kp li { counter-increment: kp; position: relative; display: block; padding: 0 0 0 34px; border: 0; }
.kp li::before { content: counter(kp); position: absolute; inset: 1px auto auto 0; inline-size: 24px; block-size: 24px; border-radius: 50%; background: #1f6b4a; color: #fff; font-size: .875rem; font-weight: 700; line-height: 24px; text-align: center; }
.kp-a { position: relative; display: block; inline-size: fit-content; margin-block: 8px 14px; }
.kp-a a { display: block; min-block-size: 0; padding: 12px 34px 12px 16px; border: 2px solid #1f6b4a; border-radius: 26px; background: #fff; color: #1f6b4a; font-size: .9375rem; font-weight: 700; line-height: 1.6; text-decoration: none; }
.kp-a a small { font-weight: 400; white-space: nowrap; }
.kp-i { display: inline-block; }
.kp-a svg { position: absolute; inset: 22px 0 auto auto; inline-size: 34px; pointer-events: none; fill: #fde9cf; stroke: #7a4205; stroke-width: 2; stroke-linejoin: round; }
.kp-m { display: block; max-inline-size: 230px; margin-block-start: 8px; border: 1px solid #d5d0c4; border-radius: 12px; background: #f6f4ef; overflow: hidden; }
.kp-m i { display: block; min-block-size: 36px; padding: 4px 14px; font-style: normal; line-height: 28px; }
.kp-m i:first-child { background: #fdf1e0; color: #7a4205; font-weight: 700; box-shadow: inset 0 0 0 2px #e8892b; border-radius: 12px 12px 0 0; }
.kp-m i:empty { border-block-start: 1px solid #e4e1da; background: linear-gradient(#d5d0c4, #d5d0c4) 14px 50% / 90px 8px no-repeat; }
.kp-n { display: inline-grid; place-items: center; inline-size: 26px; block-size: 26px; margin-inline: 6px; border: 2px solid #333; border-radius: 6px; font-size: .875rem; font-weight: 700; line-height: 1; vertical-align: -4px; }
.kp .kp-f { font-size: .8125rem; color: #5f5f5f; line-height: 1.6; }
.kp .kp-x { text-align: end; }
.kp p.kp-b { margin-block: 8px 0; }
.kp-l { margin: 0 0 14px; padding: 10px 12px; border-radius: 8px; background: #eef5f0; font-size: .875rem; line-height: 1.7; word-break: keep-all; overflow-wrap: anywhere; }
.kp-l b { display: block; color: #1f6b4a; }
.kp-x button { min-block-size: 44px; padding: 0 6px; border: 0; background: none; color: #1f6b4a; font: inherit; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.slb { background: #fdf1e0; border-radius: 8px; margin-block: 4px 14px; min-inline-size: 0; }
.slb a { color: inherit; line-height: 1.5; word-break: keep-all; overflow-wrap: anywhere; }
.slb-a { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 0 12px; padding: 7px 14px 9px; text-decoration: none; }
.slb-h { font-size: 15px; font-weight: 700; }
.slb-h > span { white-space: nowrap; margin-inline-start: 8px; }
.slb-h b { font-size: 21px; line-height: 1.25; margin-inline-end: 1px; color: #1f6b4a; }
.slb-a small { grid-column: 1; font-size: 13px; color: #7a4205; }
.slb-m { grid-area: 1 / 2 / span 2; font-size: 14px; font-weight: 700; color: #1f6b4a; text-decoration: underline; text-underline-offset: 3px; }
.slb .fa { display: block; padding: 10px 14px; border-block-end: 1px solid #f0cf9f; font-size: 15px; font-weight: 700; text-decoration-color: #d9a563; text-underline-offset: 3px; }
.slb .fa b { display: inline-block; color: #c46a00; margin-inline-end: 5px; }
@media (min-width: 1000px) { .slb { grid-area: sale; margin-block: 10px 0; } .slb-a { grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 18px; padding-block: 9px 10px; } .slb-a small { grid-column: auto; font-size: 14px; } .slb-m { grid-area: auto; } }`;
  document.head.append(css);

  function draw() {
    work();
    cards();
    strip();
    plus();
    // 開いたままのページでも、次の始まりか終わりの時刻に出し直す
    const n = Date.now(), ts = [];
    for (const k in S) ts.push(t0(S[k].s), t1(S[k].e));
    const next = Math.min(...ts.filter((x) => x > n));
    if (next - n < 2e9) setTimeout(draw, next - n + 500);
  }
  if (document.readyState === "loading" && !document.querySelector("ul.quick")) document.addEventListener("DOMContentLoaded", draw);
  else draw();
})();
