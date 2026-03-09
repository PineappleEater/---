import { useState } from "react";

const Card = ({ title, color, children, style = {} }) => (
  <div style={{ background: "white", borderRadius: 10, padding: "20px 24px", borderLeft: `5px solid ${color}`, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: 20, ...style }}>
    {title && <div style={{ fontWeight: "bold", fontSize: 15, color, marginBottom: 12, letterSpacing: 1 }}>{title}</div>}
    {children}
  </div>
);

const Tag = ({ label, color }) => (
  <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 12, background: color + "22", color, fontWeight: "bold", margin: "2px 4px 2px 0" }}>{label}</span>
);

const Arrow = ({ label }) => (
  <div style={{ textAlign: "center", color: "#999", fontSize: 18, margin: "2px 0" }}>↓{label && <span style={{ fontSize: 11, color: "#aaa", marginLeft: 6 }}>{label}</span>}</div>
);

const FlowBox = ({ text, color = "#555", bg = "#f5f5f5", bold }) => (
  <div style={{ background: bg, border: `1.5px solid ${color}`, borderRadius: 8, padding: "8px 16px", textAlign: "center", fontSize: 13, color, fontWeight: bold ? "bold" : "normal", margin: "0 auto", maxWidth: 300 }}>{text}</div>
);

function SubTabs({ tabs, active, setActive, color }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => setActive(tab.id)} style={{ padding: "8px 18px", borderRadius: 6, border: `2px solid ${active === tab.id ? color : "#ddd"}`, background: active === tab.id ? color : "white", color: active === tab.id ? "white" : "#555", fontWeight: "bold", fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif" }}>{tab.label}</button>
      ))}
    </div>
  );
}

function HyperemiaSection() {
  const [view, setView] = useState("compare");
  return (
    <div>
      <SubTabs tabs={[{ id: "compare", label: "充血 vs 淤血" }, { id: "lung", label: "肺淤血" }, { id: "liver", label: "肝淤血" }]} active={view} setActive={setView} color="#C0392B" />
      {view === "compare" && (
        <div>
          <Card title="核心对比" color="#C0392B">
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  {["", "充血（动脉性）", "淤血（静脉性）"].map((h, i) => (
                    <th key={i} style={{ padding: "10px 14px", background: ["#888", "#C0392B", "#922B21"][i], color: "white", textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[["本质", "动脉输入↑", "静脉回流受阻"], ["过程", "主动过程 🔥", "被动过程 🧊"], ["外观", "鲜红、发热", "发绀、皮温↓"], ["常见", "炎症、运动、妊娠", "心衰、静脉受压/阻塞"]].map(([l, a, b], i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#FDF2F2" }}>
                    <td style={{ padding: "9px 14px", fontWeight: "bold", color: "#888", borderBottom: "1px solid #f0f0f0" }}>{l}</td>
                    <td style={{ padding: "9px 14px", borderBottom: "1px solid #f0f0f0", borderLeft: "1px solid #f0f0f0" }}>{a}</td>
                    <td style={{ padding: "9px 14px", borderBottom: "1px solid #f0f0f0", borderLeft: "1px solid #f0f0f0" }}>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Card title="淤血的原因" color="#922B21">
            <div style={{ display: "flex", gap: 12 }}>
              {[{ icon: "🔵", t: "静脉受压", d: "肿瘤、妊娠子宫、肠扭转" }, { icon: "🟠", t: "静脉腔阻塞", d: "血栓形成、瘤栓" }, { icon: "❤️", t: "心力衰竭", d: "左心衰→肺循环淤血\n右心衰→体循环淤血" }].map(item => (
                <div key={item.t} style={{ flex: 1, background: "#FDF2F2", borderRadius: 8, padding: "14px 16px" }}>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>{item.icon}</div>
                  <div style={{ fontWeight: "bold", color: "#922B21", marginBottom: 4, fontSize: 14 }}>{item.t}</div>
                  <div style={{ fontSize: 12, color: "#666", whiteSpace: "pre-line" }}>{item.d}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card title="长期淤血的后果" color="#C0392B">
            {["组织水肿、浆膜腔积液", "淤血性出血（血管壁破裂）", "实质细胞萎缩、变性、坏死", "淤血性硬化（间质纤维化，器官变硬）"].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < 3 ? "1px solid #f0e0e0" : "none" }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#C0392B", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontSize: 14 }}>{item}</span>
              </div>
            ))}
          </Card>
        </div>
      )}
      {view === "lung" && (
        <div>
          <Card title="病因链" color="#C0392B">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <FlowBox text="左心衰竭" color="#C0392B" bg="#FDF2F2" bold />
              <Arrow label="阻碍" />
              <FlowBox text="肺静脉回流受阻" color="#922B21" bg="#FDECEA" />
              <Arrow />
              <FlowBox text="肺淤血" color="#C0392B" bg="#FDF2F2" bold />
            </div>
          </Card>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Card title="🔴 急性肺淤血" color="#E74C3C">
              <div style={{ fontSize: 13, lineHeight: 2 }}>
                <div>• 肺泡壁 <Tag label="毛细血管扩张充血" color="#E74C3C" /></div>
                <div>• 肺泡腔内 <Tag label="水肿液（漏出液）" color="#E74C3C" /></div>
                <div style={{ marginTop: 10, background: "#FEF9F9", borderRadius: 6, padding: "10px 12px", fontSize: 12, color: "#888" }}>临床：气促、呼吸困难、发绀、咳<b>粉红色泡沫痰</b></div>
              </div>
            </Card>
            <Card title="🟤 慢性肺淤血" color="#922B21">
              <div style={{ fontSize: 13, lineHeight: 2 }}>
                <div>• 肺泡腔出现 <Tag label="心衰细胞" color="#922B21" /></div>
                <div style={{ fontSize: 11, color: "#999", marginLeft: 6 }}>（吞噬含铁血黄素的巨噬细胞）</div>
                <div>• 肺泡间隔增厚、<Tag label="纤维化" color="#922B21" /></div>
                <div>• 最终 <Tag label="肺褐色硬化" color="#7B241C" /></div>
                <div style={{ fontSize: 11, color: "#999", marginLeft: 6 }}>质地变硬，呈棕褐色</div>
              </div>
            </Card>
          </div>
        </div>
      )}
      {view === "liver" && (
        <div>
          <Card title="病因链" color="#C0392B">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <FlowBox text="右心衰竭" color="#C0392B" bg="#FDF2F2" bold />
              <Arrow label="阻碍" />
              <FlowBox text="肝静脉回流受阻" color="#922B21" bg="#FDECEA" />
              <Arrow />
              <FlowBox text="肝淤血（严重程度：中央 ＞ 外周）" color="#C0392B" bg="#FDF2F2" bold />
            </div>
          </Card>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Card title="🔴 急性肝淤血" color="#E74C3C">
              <div style={{ fontSize: 13, lineHeight: 2 }}>
                <div><b>大体：</b>肝脏体积增大，暗红色</div>
                <div><b>镜下：</b>小叶中央静脉和肝窦扩张淤血</div>
              </div>
            </Card>
            <Card title="🟤 慢性肝淤血" color="#8B4513">
              <div style={{ fontSize: 13, lineHeight: 1.9 }}>
                <div><b>大体：</b><Tag label="槟榔肝" color="#8B4513" /></div>
                <div style={{ fontSize: 12, color: "#777", margin: "2px 0 6px 8px" }}>中央：暗红色（严重淤血）<br />周边：黄色（脂肪变）</div>
                <div><b>镜下（中央）：</b>肝窦扩张、肝细胞萎缩坏死</div>
                <div><b>镜下（周边）：</b>肝细胞脂肪变性</div>
                <div style={{ marginTop: 8 }}><Tag label="→ 淤血性肝硬化" color="#7B241C" /></div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

function ThrombosisSection() {
  const [view, setView] = useState("conditions");
  return (
    <div>
      <SubTabs tabs={[{ id: "conditions", label: "形成条件" }, { id: "types", label: "血栓类型" }, { id: "outcomes", label: "结局与影响" }]} active={view} setActive={setView} color="#1A5276" />
      {view === "conditions" && (
        <div>
          <Card title="Virchow 三联征" color="#1A5276">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { no: "①", title: "心血管内皮损伤", color: "#C0392B", desc: "最重要、最常见", examples: ["风湿性/感染性心内膜炎", "动脉粥样硬化斑块", "创伤性静脉内膜炎", "心肌梗死心内膜"], note: "内皮缺氧→胶原暴露→启动凝血" },
                { no: "②", title: "血流状态改变", color: "#2980B9", desc: "血流减慢或产生涡流", examples: ["长期卧床", "大手术后", "心力衰竭", "长时间静坐（飞机/游戏）"], note: "⚠️ 静坐1小时，深静脉血栓风险↑10%" },
                { no: "③", title: "血液凝固性增加", color: "#8E44AD", desc: "遗传性或获得性", examples: ["第V因子基因突变", "抗凝血因子先天缺乏", "恶性肿瘤释放促凝因子", "DIC"], note: "三者往往同时存在" },
              ].map(item => (
                <div key={item.no} style={{ background: item.color + "0F", border: `2px solid ${item.color}33`, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 24, fontWeight: "bold", color: item.color }}>{item.no}</div>
                  <div style={{ fontWeight: "bold", fontSize: 14, color: item.color, margin: "6px 0 2px" }}>{item.title}</div>
                  <div style={{ fontSize: 11, color: item.color, fontStyle: "italic", marginBottom: 8 }}>{item.desc}</div>
                  {item.examples.map((e, i) => <div key={i} style={{ fontSize: 12, color: "#555", padding: "1px 0" }}>· {e}</div>)}
                  <div style={{ marginTop: 10, fontSize: 11, color: "#888", background: "white", padding: "6px 8px", borderRadius: 6 }}>{item.note}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card title="血栓形成过程" color="#1A5276">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <FlowBox text="内皮损伤 → 血小板粘附于胶原表面" color="#1A5276" bg="#EAF2F8" bold />
              <Arrow label="涡流促进" />
              <FlowBox text="血小板不断聚集 → 血小板小梁（周边白细胞粘附）" color="#1A5276" bg="#D6EAF8" />
              <Arrow />
              <FlowBox text="启动凝血：纤维蛋白原 → 纤维蛋白" color="#2471A3" bg="#EAF2F8" />
              <Arrow />
              <FlowBox text="纤维素网罗红细胞 → 混合血栓（体部）" color="#D4AC0D" bg="#FEF9E7" />
              <Arrow />
              <FlowBox text="血管腔阻塞 → 血液凝固 → 红色血栓（尾部）" color="#C0392B" bg="#FDECEA" bold />
            </div>
          </Card>
        </div>
      )}
      {view === "types" && (
        <div>
          <Card title="延续性血栓的三部分" color="#1A5276">
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { part: "头部", type: "白色血栓", bg: "#ECF0F1", border: "#BDC3C7", tc: "#555", loc: "动脉/心瓣膜（血流快）", comp: "血小板 + 少量纤维素", macro: "灰白色细小赘生物，不易脱落" },
                { part: "体部", type: "混合血栓", bg: "#FEF9E7", border: "#D4AC0D", tc: "#7D6608", loc: "静脉（血流缓慢）", comp: "血小板小梁 + 红细胞 + 纤维素", macro: "圆柱状，灰白与褐色相间（层状）" },
                { part: "尾部", type: "红色血栓", bg: "#C0392B", border: "#C0392B", tc: "white", loc: "静脉", comp: "纤维蛋白网 + 大量红细胞", macro: "暗红色，新鲜有弹性，陈旧易脱落" },
              ].map(item => (
                <div key={item.part} style={{ flex: 1, background: item.bg, border: `2px solid ${item.border}`, borderRadius: 10, padding: 16, color: item.tc }}>
                  <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 4 }}>{item.part}</div>
                  <div style={{ fontWeight: "bold", fontSize: 16, marginBottom: 10 }}>{item.type}</div>
                  <div style={{ fontSize: 12, marginBottom: 3 }}><b>部位：</b>{item.loc}</div>
                  <div style={{ fontSize: 12, marginBottom: 3 }}><b>组成：</b>{item.comp}</div>
                  <div style={{ fontSize: 12 }}><b>大体：</b>{item.macro}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card title="透明血栓（微血栓）" color="#8E44AD">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {[["别名", "纤维素性血栓"], ["部位", "毛细血管（微循环）"], ["组成", "纤维蛋白"], ["特点", "肉眼不可见"], ["常见于", "DIC（弥漫性血管内凝血）"], ["镜下", "均质红染物质"]].map(([k, v]) => (
                <div key={k} style={{ background: "#F5EEF8", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 11, color: "#8E44AD", fontWeight: "bold" }}>{k}</div>
                  <div style={{ fontSize: 13, marginTop: 3 }}>{v}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card title="附壁血栓" color="#2980B9">
            <div style={{ fontSize: 13, lineHeight: 1.9 }}>发生于<b>心腔或动脉瘤</b>内（属混合血栓）。<br />常见：心肌梗死后心室壁、腹主动脉瘤内壁。血栓与血管壁粘连。</div>
          </Card>
        </div>
      )}
      {view === "outcomes" && (
        <div>
          <Card title="四种结局" color="#1A5276">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { icon: "💧", title: "软化、溶解、吸收", color: "#2980B9", desc: "纤溶系统激活，小血栓完全溶解，最佳结局" },
                { icon: "🌿", title: "机化与再通", color: "#27AE60", desc: "肉芽组织取代血栓（机化）→ 内皮细胞长入形成新血管（再通）→ 血流部分恢复" },
                { icon: "🪨", title: "钙化", color: "#7F8C8D", desc: "陈旧血栓钙盐沉积：静脉内→静脉石；动脉内→动脉石" },
                { icon: "💥", title: "脱落→栓塞", color: "#E74C3C", desc: "陈旧红色血栓干燥质脆，脱落后随血流堵塞远处血管" },
              ].map(item => (
                <div key={item.title} style={{ display: "flex", gap: 14, background: item.color + "11", border: `1.5px solid ${item.color}33`, borderRadius: 10, padding: "14px 16px" }}>
                  <div style={{ fontSize: 28, flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontWeight: "bold", color: item.color, fontSize: 14, marginBottom: 5 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: "#555", lineHeight: 1.7 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card title="对机体的影响" color="#C0392B">
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ flex: 1, background: "#EAFAF1", borderRadius: 8, padding: "12px 14px" }}>
                <div style={{ color: "#27AE60", fontWeight: "bold", marginBottom: 8 }}>✅ 有利</div>
                <div style={{ fontSize: 13 }}>· 止血、防止出血（血管损伤时）</div>
              </div>
              <div style={{ flex: 2, background: "#FDECEA", borderRadius: 8, padding: "12px 14px" }}>
                <div style={{ color: "#C0392B", fontWeight: "bold", marginBottom: 8 }}>❌ 有害</div>
                {["阻塞血管 → 组织缺血坏死", "栓塞（脱落堵塞远处血管）", "心瓣膜变形（机化后纤维增生）", "出血（DIC时大量消耗凝血因子）"].map((item, i) => (
                  <div key={i} style={{ fontSize: 13, padding: "2px 0" }}>· {item}</div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function EmbolismSection() {
  const [view, setView] = useState("routes");
  return (
    <div>
      <SubTabs tabs={[{ id: "routes", label: "栓子运行途径" }, { id: "types", label: "栓塞类型" }]} active={view} setActive={setView} color="#196F3D" />
      {view === "routes" && (
        <div>
          <Card title="五条运行途径" color="#196F3D">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { title: "① 体静脉/右心栓子", color: "#1A5276", flow: ["体静脉 / 右心", "↓ 沿血流", "肺动脉主干及分支", "→ 肺栓塞"] },
                { title: "② 左心/主动脉栓子", color: "#C0392B", flow: ["左心 / 主动脉", "↓ 沿血流", "全身器官小动脉", "→ 脑、肾、脾、下肢等梗死"] },
                { title: "③ 门静脉系统栓子", color: "#196F3D", flow: ["肠系膜静脉", "↓ 沿血流", "肝内门静脉分支", "→ 肝内栓塞"] },
                { title: "④ 交叉性栓塞", color: "#8E44AD", flow: ["体静脉/右心（压力↑）", "↓ 先天性房室间隔缺损", "左心 → 体循环系统", "→ 反常栓塞"] },
              ].map(item => (
                <div key={item.title} style={{ background: item.color + "0D", border: `2px solid ${item.color}33`, borderRadius: 10, padding: "14px 16px" }}>
                  <div style={{ fontWeight: "bold", color: item.color, fontSize: 13, marginBottom: 10 }}>{item.title}</div>
                  {item.flow.map((step, i) => (
                    <div key={i} style={{ textAlign: "center", fontSize: step.startsWith("↓") ? 14 : 12, color: step.startsWith("↓") ? "#bbb" : (step.startsWith("→") ? item.color : "#333"), fontWeight: step.startsWith("→") ? "bold" : "normal", padding: "2px 0" }}>{step}</div>
                  ))}
                </div>
              ))}
            </div>
          </Card>
          <Card title="⑤ 逆行性栓塞（特殊）" color="#E67E22">
            <div style={{ fontSize: 13, lineHeight: 1.9 }}>
              <b>条件：</b>胸、腹压突然升高（咳嗽、屏气）<br />
              <b>路径：</b>下腔静脉栓子 → 逆血流 → 肝、肾、髂静脉分支
            </div>
          </Card>
        </div>
      )}
      {view === "types" && (
        <div>
          {[
            { title: "🔴 血栓栓塞（最常见）", color: "#C0392B", rows: [["来源", "血栓或其脱落部分"], ["肺动脉栓塞", "95%来自下肢深静脉；大栓子→猝死；小栓子+肺淤血→出血性梗死"], ["体动脉栓塞", "多来自左心；常累及下肢、脑、肠、肾、脾"], ["影响因素", "部位、大小数量、组织耐受性、侧枝循环"]] },
            { title: "💨 气体栓塞", color: "#2980B9", rows: [["空气栓塞", "大量空气（>100ml）快速入血 → 右心气泡 → 缺氧发绀猝死"], ["减压病", "高压→低压过快，N₂游离成气泡；又称沉箱病/潜水员病"], ["诱因", "外伤、分娩、人工气胸、注射、潜水上升过快"]] },
            { title: "🟡 脂肪栓塞", color: "#E67E22", rows: [["来源", "长骨骨折、脂肪组织挫伤；血脂过高或精神强烈刺激"], ["后果", ">20μm阻塞肺循环；<20μm通过肺入体循环→全身器官栓塞"], ["严重后果", "大量脂滴→窒息+急性右心衰竭（95%长骨骨折有脂肪栓子，但仅3-4%有严重症状）"]] },
            { title: "🟣 羊水栓塞", color: "#8E44AD", rows: [["性质", "分娩过程中罕见但严重的并发症"], ["成分", "上皮角化物、胎粪、黏液、胎毛"], ["后果", "急性肺水肿、过敏性休克、DIC，死亡率 > 80%"]] },
          ].map(section => (
            <Card key={section.title} title={section.title} color={section.color} style={{ marginBottom: 16 }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                {section.rows.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "white" : section.color + "08" }}>
                    <td style={{ padding: "8px 12px", fontWeight: "bold", fontSize: 12, color: section.color, width: 110, borderBottom: "1px solid #f0f0f0" }}>{row[0]}</td>
                    <td style={{ padding: "8px 12px", fontSize: 13, borderBottom: "1px solid #f0f0f0" }}>{row[1]}</td>
                  </tr>
                ))}
              </table>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function InfarctionSection() {
  const [view, setView] = useState("overview");
  return (
    <div>
      <SubTabs tabs={[{ id: "overview", label: "概述与条件" }, { id: "types", label: "梗死类型" }]} active={view} setActive={setView} color="#7D3C98" />
      {view === "overview" && (
        <div>
          <Card title="定义" color="#7D3C98">
            <div style={{ fontSize: 14, lineHeight: 1.9, background: "#F5EEF8", padding: "12px 16px", borderRadius: 8 }}>
              由于<b>动脉血管腔阻塞</b>或<b>静脉回流受阻</b>，使局部组织和器官<b>缺血缺氧</b>而发生的<b>坏死</b>，称为梗死（Infarction）
            </div>
          </Card>
          <Card title="梗死的原因" color="#7D3C98">
            {[{ icon: "🔴", c: "血栓形成", d: "冠状动脉、脑动脉粥样硬化合并血栓形成" }, { icon: "🟠", c: "动脉栓塞", d: "血栓栓塞及其他栓塞类型" }, { icon: "🟡", c: "血管受压闭塞", d: "肿瘤压迫、嵌顿性疝、肠扭转、套叠" }, { icon: "🔵", c: "动脉痉挛", d: "冠状动脉痉挛（变异型心绞痛）" }].map((item, i, arr) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 0", borderBottom: i < arr.length - 1 ? "1px solid #f0e8ff" : "none" }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <span style={{ fontWeight: "bold", color: "#7D3C98", width: 120, flexShrink: 0, fontSize: 13 }}>{item.c}</span>
                <span style={{ fontSize: 13, color: "#555" }}>{item.d}</span>
              </div>
            ))}
          </Card>
          <Card title="梗死形成的条件" color="#7D3C98">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <div style={{ fontWeight: "bold", color: "#27AE60", marginBottom: 8 }}>✅ 不易发生梗死</div>
                <div style={{ background: "#EAFAF1", borderRadius: 8, padding: "12px 14px", fontSize: 13, lineHeight: 1.9 }}>
                  · 双重血液循环：<b>肺、肝</b><br />
                  · 丰富吻合支：<b>前臂、手</b><br />
                  · 缺血耐受性强：<b>骨骼肌、纤维结缔组织</b>
                </div>
              </div>
              <div>
                <div style={{ fontWeight: "bold", color: "#C0392B", marginBottom: 8 }}>❌ 易发生梗死</div>
                <div style={{ background: "#FDECEA", borderRadius: 8, padding: "12px 14px", fontSize: 13, lineHeight: 1.9 }}>
                  · 吻合支少：<b>肾、脾、脑</b><br />
                  · 缺血耐受性低：<b>大脑神经细胞、心肌细胞</b>
                </div>
              </div>
            </div>
          </Card>
          <Card title="梗死的形态特征" color="#7D3C98">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[{ l: "形状", i: "📐", d: "肾/脾/肺：锥形\n肠：扇形\n心脏：地图状" }, { l: "质地", i: "🫀", d: "心/肾/脾：凝固性坏死\n脑：液化性坏死（变软→囊腔）" }, { l: "颜色", i: "🎨", d: "含血少 → 灰白（贫血性）\n含血多 → 暗红（出血性）" }].map(item => (
                <div key={item.l} style={{ background: "#F5EEF8", borderRadius: 8, padding: "12px 14px" }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{item.i}</div>
                  <div style={{ fontWeight: "bold", color: "#7D3C98", marginBottom: 6 }}>{item.l}</div>
                  <div style={{ fontSize: 12, color: "#555", whiteSpace: "pre-line", lineHeight: 1.7 }}>{item.d}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
      {view === "types" && (
        <div>
          {[
            { title: "⬜ 贫血性梗死（白色梗死）", color: "#7F8C8D", condition: "结构致密、侧支循环不充分的实质器官", organs: "心、肾、脾（凝固性坏死）；脑（液化性坏死）", macro: "灰白色，质实，边缘有充血出血带", micro: "凝固性坏死，组织轮廓保存，红细胞少", examples: ["心肌梗死（不规则地图状）", "肾梗死（锥形，尖朝肾门）", "脾梗死（锥形）", "脑梗死（液化→囊性变）"] },
            { title: "🟥 出血性梗死（红色梗死）", color: "#C0392B", condition: "双重血供或丰富吻合支 + 严重淤血 + 组织疏松", organs: "肺（严重肺淤血为前提）、肠", macro: "暗红色，明显出血，肺呈锥形底靠肺膜", micro: "凝固性坏死 + 大量出血", examples: ["肺出血性梗死（严重肺淤血为先决条件）", "肠出血性梗死（肠套叠/扭转/嵌顿疝，节段性暗红，肠壁增厚质脆）"] },
            { title: "🦠 败血性梗死", color: "#E67E22", condition: "含细菌的栓子阻塞血管", organs: "多器官（常见：急性感染性心内膜炎）", macro: "凝固性坏死 + 脓肿形成", micro: "坏死中央见大量菌落及炎细胞", examples: ["急性感染性心内膜炎：心内膜→血流→器官动脉栓塞"] },
          ].map(item => (
            <Card key={item.title} title={item.title} color={item.color} style={{ marginBottom: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
                <table style={{ borderCollapse: "collapse" }}>
                  {[["发生条件", item.condition], ["好发器官", item.organs], ["大体", item.macro], ["镜下", item.micro]].map(([k, v], i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? "white" : item.color + "08" }}>
                      <td style={{ padding: "7px 10px", fontWeight: "bold", fontSize: 12, color: item.color, width: 80, borderBottom: "1px solid #f0f0f0" }}>{k}</td>
                      <td style={{ padding: "7px 10px", fontSize: 13, borderBottom: "1px solid #f0f0f0" }}>{v}</td>
                    </tr>
                  ))}
                </table>
                <div style={{ background: item.color + "11", borderRadius: 8, padding: 12 }}>
                  <div style={{ fontWeight: "bold", fontSize: 12, color: item.color, marginBottom: 8 }}>典型案例</div>
                  {item.examples.map((e, i) => <div key={i} style={{ fontSize: 12, color: "#555", marginBottom: 6, lineHeight: 1.6 }}>· {e}</div>)}
                </div>
              </div>
            </Card>
          ))}
          <Card title="梗死的结局" color="#7D3C98">
            <div style={{ display: "flex", gap: 12 }}>
              {[{ r: "机化", c: "#2980B9" }, { r: "纤维包裹、钙化", c: "#7F8C8D" }, { r: "囊性变（脑）", c: "#8E44AD" }].map(item => (
                <div key={item.r} style={{ background: item.c + "22", border: `2px solid ${item.c}44`, borderRadius: 8, padding: "10px 18px", fontSize: 14, color: item.c, fontWeight: "bold" }}>{item.r}</div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("hyperemia");
  const tabs = [
    { id: "hyperemia", label: "充血与淤血", color: "#C0392B", icon: "🩸", sub: "第一节" },
    { id: "thrombosis", label: "血栓形成", color: "#1A5276", icon: "🔬", sub: "第二节" },
    { id: "embolism", label: "栓塞", color: "#196F3D", icon: "💉", sub: "第三节" },
    { id: "infarction", label: "梗死", color: "#7D3C98", icon: "⚡", sub: "第四节" },
  ];
  const cur = tabs.find(t => t.id === active);
  return (
    <div style={{ fontFamily: "Georgia, serif", background: "#F0EBE3", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg, #1C0A08 0%, #5C2020 100%)", color: "white", padding: "24px 32px" }}>
        <div style={{ fontSize: 11, letterSpacing: 4, opacity: 0.5, marginBottom: 6, fontFamily: "monospace" }}>PATHOLOGY · 中山大学中山医学院</div>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: "bold", letterSpacing: 2 }}>局部血液循环障碍</h1>
        <div style={{ marginTop: 6, fontSize: 13, opacity: 0.55, fontStyle: "italic" }}>Local Disorders of Blood Circulation</div>
      </div>
      <div style={{ background: "#2C1810", display: "flex", padding: "0 32px", flexWrap: "wrap" }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActive(tab.id)} style={{ padding: "13px 18px", border: "none", cursor: "pointer", background: active === tab.id ? tab.color : "transparent", color: active === tab.id ? "white" : "rgba(255,255,255,0.5)", fontWeight: "bold", fontSize: 13, fontFamily: "Georgia, serif", borderBottom: active === tab.id ? `3px solid ${tab.color}` : "3px solid transparent", transition: "all 0.2s" }}>
            {tab.icon} <span style={{ fontSize: 10, opacity: 0.7, marginRight: 3 }}>{tab.sub}</span>{tab.label}
          </button>
        ))}
      </div>
      <div style={{ background: cur.color, color: "white", padding: "10px 32px", fontSize: 14, fontWeight: "bold" }}>
        {cur.icon} {cur.sub} · {cur.label}
      </div>
      <div style={{ padding: "24px 32px", maxWidth: 960, margin: "0 auto" }}>
        {active === "hyperemia" && <HyperemiaSection />}
        {active === "thrombosis" && <ThrombosisSection />}
        {active === "embolism" && <EmbolismSection />}
        {active === "infarction" && <InfarctionSection />}
      </div>
      <div style={{ background: "#2C1810", color: "rgba(255,255,255,0.65)", padding: "18px 32px", fontSize: 12, lineHeight: 2.2 }}>
        <div style={{ fontWeight: "bold", color: "white", marginBottom: 6, letterSpacing: 2, fontSize: 11 }}>📋 考点速记</div>
        <div>肺淤血 → <b style={{ color: "#F1948A" }}>心衰细胞 + 肺褐色硬化</b> ｜ 肝淤血 → <b style={{ color: "#F1948A" }}>槟榔肝</b></div>
        <div>血栓三联征 → <b style={{ color: "#AED6F1" }}>内皮损伤（最重要） + 血流改变 + 凝固性↑</b></div>
        <div>血栓类型 → <b style={{ color: "#AED6F1" }}>白色（头）/ 混合（体）/ 红色（尾）/ 透明（微循环/DIC）</b></div>
        <div>最常见栓塞 → <b style={{ color: "#A9DFBF" }}>血栓栓塞</b>，肺栓子 95% 来自<b style={{ color: "#A9DFBF" }}>下肢深静脉</b></div>
        <div>出血性梗死条件 → <b style={{ color: "#D7BDE2" }}>双重血供/丰富吻合支 + 严重淤血 + 组织疏松（肺、肠）</b></div>
      </div>
    </div>
  );
}