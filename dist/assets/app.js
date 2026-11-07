const days = [
  {
    id: "D1", date: "7月11日", dow: "周日", type: "rest", country: "法国", color: "red",
    title: "日内瓦机场 → 霞慕尼 → 冰海", short: "抵达与冰川适应日", distance: "城市步行", gain: "—", loss: "—", duration: "半日",
    route: "GVA 入境取行李 → Mountain Drop-offs 接驳约 1h15 → 酒店寄存行李 → Montenvers 齿轨火车 → Mer de Glace 冰海 → 返回霞慕尼。",
    note: "若落地延误或末班车风险上升，直接取消冰海，把体力留给后面的高山日。入住时向酒店索取 Carte d’Hôte。",
    highlights: ["Montenvers", "Mer de Glace", "Carte d’Hôte"],
    stay: "La Chaumière Mountain Lodge", stayUrl: "https://www.chaumierelodge.com/en",
    hike: [], transit: [[46.2381,6.1090],[46.179,6.50],[45.9237,6.8694],[45.9313,6.9168]], start: [45.9237,6.8694], end: [45.9313,6.9168]
  },
  {
    id: "D2", date: "7月12日", dow: "周一", type: "rest", country: "法国",
    title: "Aiguille du Midi 南针峰", short: "3,842 m 高海拔观景日", distance: "城市步行", gain: "缆车", loss: "缆车", duration: "3–5h",
    route: "酒店 → 南针峰缆车站 → Aiguille du Midi 3,842 m → 原路返回 → 下午补给与休整。",
    note: "必须预约时段。到顶后放慢动作；若明显头痛、恶心或眩晕，立即乘缆车下降。轻松版可整日取消。",
    highlights: ["3,842 m", "必须预约", "高反观察"],
    stay: "La Chaumière Mountain Lodge", stayUrl: "https://www.chaumierelodge.com/en",
    hike: [], transit: [[45.9237,6.8694],[45.9189,6.8706],[45.8786,6.8874]], start: [45.9189,6.8706], end: [45.8786,6.8874]
  },
  {
    id: "D3", date: "7月13日", dow: "周二", type: "hike", country: "法国", must: true,
    title: "Flégère → Lac Blanc → Argentière", short: "白湖与切塞里湖 · 明信片日", distance: "11–14 km", gain: "+650 m", loss: "−1,200 m", duration: "5–6h",
    route: "Mont-Blanc Express 到 Les Praz → Flégère 缆车上山 → Lac Blanc → Lacs des Chéserys → Col des Montets → Argentière。",
    note: "下撤长、对膝盖压力大。若雨后岩面湿滑，不走带长梯的 Tré-le-Champ 变体，沿 Col des Montets 方向下降。",
    highlights: ["必走", "雪山倒影", "长下坡"],
    stay: "Hôtel de La Couronne", stayUrl: "https://www.hotelcouronne.com/en/",
    hike: [[45.9602,6.8870],[45.9705,6.8840],[45.9822,6.8911],[45.9870,6.9020],[46.0032,6.9230],[45.9842,6.9270]], transit: [[45.9237,6.8694],[45.9390,6.8890],[45.9602,6.8870]], start: [45.9602,6.8870], end: [45.9842,6.9270]
  },
  {
    id: "D4", date: "7月14日", dow: "周三", type: "hike", country: "法国 → 瑞士",
    title: "Le Tour → Col de Balme → Trient", short: "跨过第一条国境线", distance: "12–14 km", gain: "+800 m", loss: "−900 m", duration: "5–6h",
    route: "Argentière 公交到 Le Tour → Col de Balme 2,191 m → Le Peuty → Trient；再按 213 路班次接到 Col de la Forclaz 酒店。",
    note: "住宿不在 Trient 村。若没有合适公交 / 接驳，步行上 Col de la Forclaz 还要增加约 3 km 与 +250 m。轻松版可用 Charamillon / Autannes 缆车缩短上升。",
    correction: "住宿错位：走到 Trient 不等于走到酒店。",
    highlights: ["法瑞边境", "Col de Balme", "需核对末段接驳"],
    stay: "Hôtel du Col de la Forclaz", stayUrl: "https://www.coldelaforclaz.ch/",
    hike: [[46.0032,6.9461],[46.0125,6.9510],[46.0260,6.9690],[46.0430,6.9770],[46.0500,6.9850],[46.0580,6.9960]], transit: [[45.9842,6.9270],[46.0032,6.9461],[46.0580,7.0010]], start: [46.0032,6.9461], end: [46.0580,6.9960]
  },
  {
    id: "D5", date: "7月15日", dow: "周四", type: "hike", country: "瑞士", relaxedSkip: true,
    title: "Trient → Martigny → Orsières → La Fouly", short: "跨谷交通 + 恢复步行", distance: "3–4 km", gain: "+100 m", loss: "−50 m", duration: "交通日",
    route: "Col de la Forclaz 乘 PostBus 213 → Martigny → RegionAlps 到 Orsières → PostBus 272 到 La Fouly → 步行 / 公交到 Ferret。",
    note: "Hotel du Col de Fenêtre 位于 Ferret，不在 La Fouly 中心。2027 的 272 路延伸停靠与时间需在 SBB App 发布后确认。",
    highlights: ["恢复日", "213 + 火车 + 272", "轻松版可不走"],
    stay: "Hotel du Col de Fenêtre", stayUrl: "https://hotelducoldefenetre.ch/",
    hike: [[45.9340,7.0990],[45.9250,7.0940],[45.9110,7.0810]], transit: [[46.0580,7.0010],[46.1010,7.0730],[46.0300,7.1450],[45.9340,7.0990]], start: [45.9340,7.0990], end: [45.9110,7.0810]
  },
  {
    id: "D6", date: "7月16日", dow: "周五", type: "hike", country: "瑞士 → 意大利", must: true,
    title: "Ferret → Grand Col Ferret → Arnuva", short: "牧场、冰川与大费雷垭口", distance: "14–16 km", gain: "+900 m", loss: "−800 m", duration: "5–6h",
    route: "Ferret → La Peule → Grand Col Ferret 2,537 m → Rifugio Elena → Arnuva → 免费山谷公交到 Courmayeur P.le Monte Bianco。",
    note: "原稿写 17–18 km，但若从 Ferret 的酒店出发，通常更接近 14–16 km；具体以你从酒店接回 TMB 的轨迹为准。",
    correction: "起点修正：住宿在 Ferret，别先折返回 La Fouly。",
    highlights: ["必走", "2,537 m", "瑞意边境"],
    stay: "Hotel Edelweiss Courmayeur", stayUrl: "https://www.courmayeurmontblanc.it/en/strutture/hotel-edelweiss/",
    hike: [[45.9110,7.0810],[45.8990,7.0910],[45.8890,7.0780],[45.8840,7.0690],[45.8750,7.0390]], transit: [[45.8750,7.0390],[45.8340,7.0000],[45.7910,6.9720]], start: [45.9110,7.0810], end: [45.8750,7.0390]
  },
  {
    id: "D7", date: "7月17日", dow: "周六", type: "rest", country: "意大利",
    title: "Courmayeur 休整日", short: "洗衣、登山博物馆与酒庄", distance: "城市步行", gain: "—", loss: "—", duration: "自由安排",
    route: "上午 Museo Alpino Duca degli Abruzzi → 老城午餐 → 公交到 Morgex → Cave Mont Blanc 预约参观 / 品酒 → 返回 Courmayeur。",
    note: "如果 D6 疲劳或天气不稳，把品酒改成完整休息；温泉、按摩和咖啡馆都是更好的恢复选项。",
    highlights: ["洗衣", "博物馆", "酒庄需预约"],
    stay: "Hotel Edelweiss Courmayeur", stayUrl: "https://www.courmayeurmontblanc.it/en/strutture/hotel-edelweiss/",
    hike: [], transit: [[45.7910,6.9720],[45.7560,7.0380],[45.7910,6.9720]], start: [45.7910,6.9720], end: [45.7560,7.0380]
  },
  {
    id: "D8", date: "7月18日", dow: "周日", type: "hike", country: "意大利 → 法国", must: true,
    title: "La Visaille → Col de la Seigne → Mottets", short: "整趟景观密度最高的一天", distance: "14–15 km", gain: "+950 m", loss: "−750 m", duration: "6–7h",
    route: "Courmayeur 乘 Val Veny 公交 → La Visaille → Lac Combal → Rifugio Elisabetta → Col de la Seigne 2,516 m → Refuge des Mottets。",
    note: "无稳定网络的长段。雷暴天要提早出发并在预报时段前越过塞涅垭口；Mottets 要求 18:30 前抵达。",
    highlights: ["必走", "2,516 m", "易遇下午雷暴"],
    stay: "Refuge des Mottets", stayUrl: "https://www.montourdumontblanc.com/index.php/en/refuges/refuge-des-mottets",
    hike: [[45.7630,6.9130],[45.7690,6.8760],[45.7650,6.8660],[45.7650,6.8370],[45.7500,6.8070],[45.7380,6.7780]], transit: [[45.7910,6.9720],[45.7630,6.9130]], start: [45.7630,6.9130], end: [45.7380,6.7780]
  },
  {
    id: "D9", date: "7月19日", dow: "周一", type: "hike", country: "法国", relaxedSkip: true,
    title: "Refuge des Mottets → Les Chapieux", short: "天气缓冲与恢复日", distance: "6–9 km", gain: "+80 m", loss: "−390 m", duration: "2–3h",
    route: "Mottets → La Ville des Glaciers → Vallée des Glaciers → Les Chapieux。轻松版可按 2027 夏季接驳运行情况，从 Ville des Glaciers 乘车下行。",
    note: "不同轨迹对这一段给出约 6–9 km。按住宿门口到住宿门口预留，不用为了凑里程绕路。",
    highlights: ["恢复日", "天气缓冲", "轻松版可接驳"],
    stay: "Auberge de la Nova", stayUrl: "https://refugelanova.com/",
    hike: [[45.7380,6.7780],[45.7130,6.7610],[45.6961,6.7351]], transit: [], start: [45.7380,6.7780], end: [45.6961,6.7351]
  },
  {
    id: "D10", date: "7月20日", dow: "周二", type: "hike", country: "法国", must: true,
    title: "Les Chapieux → 双垭口 → Les Contamines", short: "全程最硬的一天 · 荒野长线", distance: "19–21 km", gain: "+950 m", loss: "−1,350 m", duration: "7–9h",
    route: "Les Chapieux → Col de la Croix du Bonhomme → Col du Bonhomme → La Balme → Notre-Dame-de-la-Gorge → Les Contamines。",
    note: "原稿写 14–16 km，多个轨迹与住宿距离校核后应按 19–21 km 准备。Croix du Bonhomme 山屋关闭至 2029 年，不能补给或住宿，必须携带足够水和路粮。",
    correction: "重要修正：这是 19–21 km 的长距离日，不是 14–16 km。",
    highlights: ["长距离日", "山屋关闭", "双垭口"],
    stay: "Chalet Hôtel Gai Soleil", stayUrl: "https://www.gaisoleil.com/",
    hike: [[45.6961,6.7351],[45.7060,6.7250],[45.7221,6.7173],[45.7350,6.7080],[45.7540,6.7030],[45.7740,6.7090],[45.7830,6.7150],[45.8210,6.7280]], transit: [], start: [45.6961,6.7351], end: [45.8210,6.7280]
  },
  {
    id: "D11", date: "7月21日", dow: "周三", type: "rest", country: "法国",
    title: "Les Contamines → Annecy", short: "交通转换 + 湖城散步", distance: "城市步行", gain: "—", loss: "—", duration: "2.5–3h 交通",
    route: "Les Contamines 乘 Cars Région Y84 → Saint-Gervais-Le Fayet → TER 经 La Roche-sur-Foron → Annecy → 老城、运河与湖边。",
    note: "给换乘留至少 20 分钟；Y84 与 TER 均以 2027 当日时刻为准。",
    highlights: ["Y84", "TER", "Annecy 老城"],
    stay: "Hôtel des Alpes Annecy", stayUrl: "https://www.hotelannecy.com/",
    hike: [], transit: [[45.8210,6.7280],[45.9060,6.7010],[46.0670,6.3120],[45.8990,6.1290]], start: [45.8210,6.7280], end: [45.8990,6.1290]
  },
  {
    id: "D12", date: "7月22日", dow: "周四", type: "rest", country: "法国 → 瑞士",
    title: "Annecy → 日内瓦机场", short: "留足返程缓冲", distance: "城市步行", gain: "—", loss: "—", duration: "1–1.5h 交通",
    route: "上午安纳西散步与午餐 → Annecy Gare Routière → FlixBus 直达 Geneva Airport → 酒店免费接驳。",
    note: "不选最后一班。建议 14:00 左右离开安纳西，确保即使公交延误也能在机场区域过夜。",
    highlights: ["FlixBus", "不坐末班", "机场酒店"],
    stay: "Nash Airport Hotel", stayUrl: "https://www.nashairporthotel.com/",
    hike: [], transit: [[45.8990,6.1290],[46.2381,6.1090],[46.2260,6.1030]], start: [45.8990,6.1290], end: [46.2381,6.1090]
  },
  {
    id: "D13", date: "7月23日", dow: "周五", type: "rest", country: "瑞士",
    title: "日内瓦机场 → 回国", short: "返程日", distance: "—", gain: "—", loss: "—", duration: "预留 3h",
    route: "Nash Airport Hotel → 免费机场接驳 → 09:00 前后进入航站楼 → 计划 12:00 左右国际航班。",
    note: "2027 夏季最终航班时刻未全部发布。若实际起飞早于中午，以起飞前 3 小时到航站楼为硬约束。",
    highlights: ["提前 3 小时", "核对航站楼", "退税另加时间"],
    stay: "—", stayUrl: "",
    hike: [], transit: [[46.2260,6.1030],[46.2381,6.1090]], start: [46.2260,6.1030], end: [46.2381,6.1090]
  }
];

const stays = [
  ["7/11–12 · 2晚", "霞慕尼", "La Chaumière Mountain Lodge", "酒店距市中心约 10 分钟，适合作为 D1/D2 基地。入住时索取 Carte d’Hôte。", "https://www.chaumierelodge.com/en", "官网直订", ""],
  ["7/13 · 1晚", "Argentière", "Hôtel de La Couronne", "位于 TMB 动线上，D3 长下坡后无需折返霞慕尼。", "https://www.hotelcouronne.com/en/", "官网直订", ""],
  ["7/14 · 1晚", "Col de la Forclaz", "Hôtel du Col de la Forclaz", "酒店在 1,527 m 垭口，不在 Trient 村；订房同时询问末段接驳。", "https://www.coldelaforclaz.ch/", "邮件 / 官网", ""],
  ["7/15 · 1晚", "Ferret", "Hotel du Col de Fenêtre", "私人房仅通过邮件预订，宿舍可在线预订。位置比 La Fouly 更靠近 D6 起点。", "https://hotelducoldefenetre.ch/", "邮件优先", ""],
  ["7/16–17 · 2晚", "Courmayeur", "Hotel Edelweiss", "连住两晚，适合洗衣与完整恢复；以当地官方酒店页核对联系信息。", "https://www.courmayeurmontblanc.it/en/strutture/hotel-edelweiss/", "联系酒店", ""],
  ["7/18 · 1晚", "Vallée des Glaciers", "Refuge des Mottets", "2027 开放期已发布为 6/10–9/20；热门日期极快售罄，优先锁定。", "https://www.montourdumontblanc.com/index.php/en/refuges/refuge-des-mottets", "稀缺山屋", "hot"],
  ["7/19 · 1晚", "Les Chapieux", "Auberge de la Nova", "D9 恢复日终点。确认晚餐、早餐和现场付款方式。", "https://refugelanova.com/", "稀缺山屋", "hot"],
  ["7/20 · 1晚", "Les Contamines", "Chalet Hôtel Gai Soleil", "D10 长距离结束后的村镇酒店，带恢复设施；官网价格随房型变化。", "https://www.gaisoleil.com/", "官网直订", ""],
  ["7/21 · 1晚", "Annecy", "Hôtel des Alpes", "靠近火车与巴士站，步行可到老城与湖边。", "https://www.hotelannecy.com/", "官网直订", ""],
  ["7/22 · 1晚", "Geneva Airport", "Nash Airport Hotel", "机场附近过夜，官方提供定时接驳；按最终航班反推班次。", "https://www.nashairporthotel.com/", "官网直订", ""]
];

const transport = [
  ["D1", "GVA → Chamonix", "Mountain Drop-offs 共享接驳。建议与航班同时预订，入境延误要看改签条款。", "https://en.chamonix.com/plan-my-stay/usual-information-services/transports/vtc/mountain-drop-offs"],
  ["D1", "Montenvers 冰海", "齿轨火车、缆车与冰洞开放状态会受工程和天气影响，先查当日末班。", "https://montenversmerdeglace.montblancnaturalresort.com/en/horaires-tarifs"],
  ["D2", "Aiguille du Midi", "按预约时段到站；强风可能停运，保留退改弹性。", "https://aiguilledumidi.montblancnaturalresort.com/en/timetables-rates"],
  ["D3–4", "Chamonix 山谷交通", "Carte d’Hôte 可用于山谷火车政策；夏季公交不要使用“2026 春季版”代替。", "https://en.chamonix.com"],
  ["D5", "Forclaz → Martigny", "PostBus 213；你提供的 PDF 是线网图，不是 2027 当日时刻表。", "https://www3.postauto.ch/-/media/postauto/fahrplan-und-netz/liniennetz/dokumente/wallis/liniennetz-martigny-vallee-du-trient.pdf?vs=4"],
  ["D5", "Martigny → Orsières", "RegionAlps 铁路；在 SBB / RegionAlps 按 2027-07-15 查询连接。", "https://www.regionalps.ch/train-valais/martigny-chable-orsieres-1576.html"],
  ["D5", "Orsières → La Fouly / Ferret", "PostBus 272；终点是否延伸到 Ferret，要等 2027 夏季时刻发布。", "https://www.sbb.ch/en"],
  ["D6 / D8", "Courmayeur 山谷公交", "Val Ferret / Val Veny 夏季接驳。2026 免费不代表 2027 自动免费。", "https://aosta.arriva.it/en/courmayeur-mont-blanc/"],
  ["D11", "Les Contamines → Annecy", "Y84 + TER，经 Saint-Gervais-Le Fayet 与 La Roche-sur-Foron。", "https://www.laregionvoustransporte.fr/"],
  ["D12", "Annecy → GVA", "FlixBus 直达机场，宁可早到也不坐最后一班。", "https://global.flixbus.com/bus-routes/bus-annecy-geneva-airport"]
];

const sourceLinks = [
  ["TMB 山屋与客栈", "https://www.chamoniarde.com/vos-activites/tour-du-mont-blanc"],
  ["日内瓦机场接驳", "https://en.chamonix.com/plan-my-stay/usual-information-services/transports/vtc/mountain-drop-offs"],
  ["Montenvers 冰海", "https://montenversmerdeglace.montblancnaturalresort.com/en/horaires-tarifs"],
  ["Aiguille du Midi", "https://aiguilledumidi.montblancnaturalresort.com/en/timetables-rates"],
  ["Chamonix 官方旅游局", "https://en.chamonix.com"],
  ["2026 春季公交 PDF（仅参考）", "https://de.chamonix.com/sites/default/files/media/brochures/Guide-Printemps-Bus-2026.pdf"],
  ["PostAuto 线网 PDF", "https://www3.postauto.ch/-/media/postauto/fahrplan-und-netz/liniennetz/dokumente/wallis/liniennetz-martigny-vallee-du-trient.pdf?vs=4"],
  ["RegionAlps Martigny–Orsières", "https://www.regionalps.ch/train-valais/martigny-chable-orsieres-1576.html"],
  ["Orsières–La Fouly 交通参考", "https://www.rome2rio.com/map/Orsi%C3%A8res/La-Fouly?accom_comparison=true"],
  ["Courmayeur 山谷公交", "https://aosta.arriva.it/en/courmayeur-mont-blanc/"]
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function renderDays() {
  $("#dayList").innerHTML = days.map((day) => `
    <article class="day-card ${day.id === "D3" ? "selected" : ""}" data-day="${day.id}" data-type="${day.type}" data-relaxed-skip="${day.relaxedSkip ? "true" : "false"}">
      <button class="day-card-button" type="button" aria-expanded="${day.id === "D3"}">
        <span class="day-id"><strong>${day.id}</strong><span>${day.date}<br>${day.dow}</span></span>
        <span class="day-title"><h3>${day.title}</h3><p>${day.short} · ${day.country}</p></span>
        <span class="day-metrics">
          <span><strong>${day.distance}</strong><span>距离</span></span>
          <span><strong>${day.gain}</strong><span>爬升</span></span>
          <span><strong>${day.duration}</strong><span>用时</span></span>
        </span>
      </button>
      <div class="day-detail">
        <p class="day-route"><strong>当天怎么走：</strong>${day.route}</p>
        <div><p>${day.note}</p>${day.correction ? `<p class="correction">${day.correction}</p>` : ""}<div class="day-tags">${day.highlights.map(x => `<span>${x}</span>`).join("")}</div></div>
        <p><strong>住宿</strong><br>${day.stayUrl ? `<a href="${day.stayUrl}" target="_blank" rel="noopener">${day.stay} ↗</a>` : day.stay}</p>
      </div>
    </article>
  `).join("");
}

function renderStays() {
  $("#stayGrid").innerHTML = stays.map(([date, place, name, desc, url, status, hot]) => `
    <article class="stay-card">
      <div class="stay-meta"><span>${date}</span><span>${place}</span></div>
      <h3>${name}</h3><p>${desc}</p>
      <div class="stay-actions"><a href="${url}" target="_blank" rel="noopener">查看并预订 ↗</a><span class="stay-status ${hot}">${status}</span></div>
    </article>
  `).join("");
}

function renderTransport() {
  $("#transportFlow").innerHTML = transport.map(([day, title, desc, url]) => `
    <article class="transport-card"><span>${day}</span><h3>${title}</h3><p>${desc}</p><a href="${url}" target="_blank" rel="noopener">打开官方入口 ↗</a></article>
  `).join("");
  $("#sourceLinks").innerHTML = sourceLinks.map(([name, url], i) => `<a href="${url}" target="_blank" rel="noopener"><span>${String(i + 1).padStart(2, "0")} · ${name}</span><b>↗</b></a>`).join("");
}

renderDays();
renderStays();
renderTransport();

let map;
let layers = [];
const allPoints = days.flatMap(d => [...d.hike, ...d.transit]);

function clearLayers() {
  layers.forEach(layer => layer.remove());
  layers = [];
}

function routeMarker(latlng, label, text) {
  const icon = L.divIcon({ className: "map-pin", html: label, iconSize: [26, 26] });
  const marker = L.marker(latlng, { icon }).bindTooltip(text, { direction: "top", offset: [0, -12] });
  marker.addTo(map); layers.push(marker);
}

function showDay(dayId) {
  const day = days.find(d => d.id === dayId);
  if (!day || !map) return;
  clearLayers();
  const visiblePoints = [];
  if (day.transit.length > 1) {
    const transitLine = L.polyline(day.transit, { color: "#2f6f98", weight: 4, opacity: .75, dashArray: "8 9", lineCap: "round" }).addTo(map);
    layers.push(transitLine); visiblePoints.push(...day.transit);
  }
  if (day.hike.length > 1) {
    const casing = L.polyline(day.hike, { color: "#ffffff", weight: 8, opacity: .9, lineCap: "round", lineJoin: "round" }).addTo(map);
    const hikeLine = L.polyline(day.hike, { color: "#db3d36", weight: 5, opacity: 1, lineCap: "round", lineJoin: "round" }).addTo(map);
    layers.push(casing, hikeLine); visiblePoints.push(...day.hike);
  }
  routeMarker(day.start, "起", `${day.id} 起点`);
  routeMarker(day.end, "终", `${day.id} 终点`);
  visiblePoints.push(day.start, day.end);
  map.fitBounds(visiblePoints, { padding: [42, 42], maxZoom: 12 });
  $("#mapDay").textContent = day.id;
  $("#mapTitle").textContent = day.title;
}

function initMap() {
  if (!window.L) {
    $("#map").innerHTML = "<p style='padding:30px'>地图资源加载失败。每日文字路线仍可使用；请检查网络后刷新。</p>";
    return;
  }
  map = L.map("map", { zoomControl: false, scrollWheelZoom: false }).setView([45.88, 6.88], 9);
  L.control.zoom({ position: "bottomright" }).addTo(map);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 15,
    attribution: "&copy; OpenStreetMap"
  }).addTo(map);
  showDay("D3");
}

initMap();

$("#dayList").addEventListener("click", (event) => {
  const button = event.target.closest(".day-card-button");
  if (!button) return;
  const card = button.closest(".day-card");
  $$(".day-card").forEach(c => {
    const selected = c === card;
    c.classList.toggle("selected", selected);
    $(".day-card-button", c).setAttribute("aria-expanded", selected);
  });
  showDay(card.dataset.day);
  if (window.innerWidth < 1080) $(".map-shell").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("#resetMap").addEventListener("click", () => {
  if (!map) return;
  clearLayers();
  const full = L.polyline(days.filter(d => d.hike.length > 1).flatMap(d => d.hike), { color: "#db3d36", weight: 4, opacity: .85 }).addTo(map);
  layers.push(full);
  map.fitBounds(allPoints, { padding: [25, 25] });
  $("#mapDay").textContent = "ALL";
  $("#mapTitle").textContent = "13 天全程概览";
});

function activateTab(tabId, updateHash = true) {
  $$(".tab-nav [role=tab]").forEach(tab => {
    const active = tab.dataset.tab === tabId;
    tab.setAttribute("aria-selected", active);
    tab.tabIndex = active ? 0 : -1;
  });
  $$(".tab-panel").forEach(panel => {
    const active = panel.id === tabId;
    panel.hidden = !active;
    panel.classList.toggle("active", active);
  });
  if (updateHash) history.replaceState(null, "", `#${tabId}`);
  if (tabId === "itinerary" && map) setTimeout(() => map.invalidateSize(), 50);
}

$(".tab-nav").addEventListener("click", (event) => {
  const tab = event.target.closest("[role=tab]");
  if (!tab) return;
  activateTab(tab.dataset.tab);
  $(".tab-nav").scrollIntoView({ behavior: "smooth", block: "start" });
});

$(".tab-nav").addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  const tabs = $$(".tab-nav [role=tab]");
  const current = tabs.indexOf(document.activeElement);
  const next = (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
  tabs[next].focus(); tabs[next].click();
});

$$('.jump-tab').forEach(btn => btn.addEventListener('click', () => {
  activateTab(btn.dataset.tab);
  $(".tab-nav").scrollIntoView({ behavior: "smooth" });
}));

$$('.filter-chip').forEach(btn => btn.addEventListener('click', () => {
  $$('.filter-chip').forEach(x => x.classList.toggle('active', x === btn));
  const filter = btn.dataset.filter;
  $$('.day-card').forEach(card => {
    card.hidden = filter !== 'all' && (filter === 'hike' ? card.dataset.type !== 'hike' : card.dataset.type === 'hike');
  });
}));

$$('.mode-switch button').forEach(btn => btn.addEventListener('click', () => {
  $$('.mode-switch button').forEach(x => x.classList.toggle('active', x === btn));
  const relaxed = btn.dataset.mode === 'relaxed';
  $$('.day-card').forEach(card => card.classList.toggle('relaxed-skip', relaxed && card.dataset.relaxedSkip === 'true'));
}));

$("#printGuide").addEventListener("click", () => window.print());
$("#copyLink").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    $("#copyLink").textContent = "已复制";
    setTimeout(() => $("#copyLink").textContent = "复制链接", 1600);
  } catch { $("#copyLink").textContent = "请复制地址栏"; }
});

$("#downloadCsv").addEventListener("click", () => {
  const rows = [["日期","天数","路线","距离","爬升","下降","住宿"], ...days.map(d => [d.date,d.id,d.title,d.distance,d.gain,d.loss,d.stay])];
  const csv = '\ufeff' + rows.map(row => row.map(v => `"${String(v).replaceAll('"','""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = 'TMB-2027-每日行程.csv'; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const initialTab = location.hash.slice(1);
if ($(`#${initialTab}.tab-panel`)) activateTab(initialTab, false);
