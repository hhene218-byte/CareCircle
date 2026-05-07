const symptomMap = {
  fever: {
    name: "发热",
    departments: ["发热门诊", "呼吸内科", "感染科", "儿科"],
    watch: ["体温超过 39℃ 或持续高热", "儿童精神差、惊厥", "伴皮疹、颈部强直或严重乏力"],
    prep: ["记录最高体温和退烧药使用时间", "带近期检查报告", "说明接触史、旅行史和疫苗情况"],
    treatment: ["医生可能根据情况安排血常规、病原检测或影像检查", "治疗方向可能包括退热、补液、抗感染或观察随访"]
  },
  cough: {
    name: "咳嗽/咽痛",
    departments: ["呼吸内科", "耳鼻喉科", "儿科", "感染科"],
    watch: ["呼吸困难、嘴唇发紫", "咳血", "高热不退或胸痛"],
    prep: ["记录咳嗽多久、是否有痰和痰色", "说明是否接触过感染者", "带正在使用的止咳、抗生素或吸入药信息"],
    treatment: ["医生可能评估咽喉、肺部听诊、血常规或胸片", "治疗方向可能包括对症处理、雾化、抗感染或过敏/哮喘管理"]
  },
  chest: {
    name: "胸痛/胸闷",
    departments: ["急诊", "心内科", "呼吸内科"],
    watch: ["压榨样胸痛、出汗、恶心", "呼吸困难", "疼痛放射到左臂、肩背或下颌"],
    prep: ["记录发作时间、持续多久、诱因", "带既往心电图、心脏病史和用药", "不要自行开车前往医院"],
    treatment: ["医生可能优先做心电图、心肌酶、胸部影像等排查急症", "治疗方向取决于是否存在心血管、肺部或胃食管相关问题"]
  },
  abdomen: {
    name: "腹痛/腹泻/呕吐",
    departments: ["消化内科", "急诊", "普外科", "儿科"],
    watch: ["腹痛剧烈或持续加重", "黑便、血便或呕血", "明显脱水、持续呕吐、右下腹痛"],
    prep: ["记录疼痛位置、排便次数和性状", "说明吃过什么、是否多人同病", "避免自行大量止痛以免掩盖病情"],
    treatment: ["医生可能安排血液、尿液、粪便或腹部影像检查", "治疗方向可能包括补液、止吐、胃肠保护、抗感染或外科评估"]
  },
  head: {
    name: "头痛/头晕",
    departments: ["神经内科", "急诊", "耳鼻喉科"],
    watch: ["突发最严重头痛", "肢体无力、口角歪斜、说话含糊", "意识改变、抽搐、头部外伤后加重"],
    prep: ["记录头痛位置、性质和发作频率", "测量血压", "带既往脑部影像、偏头痛或高血压病史"],
    treatment: ["医生可能进行神经系统查体、血压评估或影像检查", "治疗方向可能包括止痛、眩晕处理、血压管理或进一步排查"]
  },
  skin: {
    name: "皮疹/瘙痒",
    departments: ["皮肤科", "过敏反应严重时急诊"],
    watch: ["面唇肿胀、喘憋", "皮疹快速扩散伴高热", "眼口生殖器黏膜受累"],
    prep: ["拍照记录皮疹变化", "列出近期食物、药物、护肤品和接触物", "不要抓挠或自行混用激素药膏"],
    treatment: ["医生可能判断过敏、感染、免疫或药疹等方向", "治疗方向可能包括外用药、抗过敏、抗感染或停用可疑诱因"]
  },
  urinary: {
    name: "尿频/尿痛",
    departments: ["泌尿外科", "肾内科", "妇科"],
    watch: ["发热寒战、腰痛", "血尿明显", "孕期尿痛或儿童尿痛"],
    prep: ["记录排尿次数、疼痛和尿色", "就诊前尽量保留尿样条件", "说明是否有结石、肾病或近期性生活"],
    treatment: ["医生可能安排尿常规、尿培养或泌尿系统超声", "治疗方向可能包括抗感染、解痉、补液或结石相关处理"]
  },
  period: {
    name: "月经异常/妇科不适",
    departments: ["妇科", "产科", "急诊"],
    watch: ["异常大量出血、晕厥", "怀孕可能伴腹痛或出血", "下腹剧痛、发热"],
    prep: ["记录末次月经、周期和出血量", "说明是否可能怀孕", "带既往妇科检查和用药信息"],
    treatment: ["医生可能安排妊娠检测、妇科超声或激素相关检查", "治疗方向可能包括止血、抗感染、内分泌调节或孕产评估"]
  },
  mental: {
    name: "焦虑/失眠/情绪低落",
    departments: ["精神心理科", "睡眠门诊", "全科医学科"],
    watch: ["出现自伤或伤人想法", "连续多日无法睡眠并影响功能", "幻觉、妄想或行为失控"],
    prep: ["记录睡眠时间、情绪波动和诱因", "列出咖啡因、酒精和药物使用", "可请信任的人陪同就医"],
    treatment: ["医生可能进行心理量表、睡眠评估或排查躯体因素", "治疗方向可能包括心理治疗、睡眠干预、药物治疗或危机干预"]
  },
  pain: {
    name: "腰背痛/关节痛",
    departments: ["骨科", "康复医学科", "风湿免疫科"],
    watch: ["外伤后疼痛明显", "大小便异常或下肢麻木无力", "关节红肿热痛伴发热"],
    prep: ["记录疼痛部位、活动受限和诱因", "说明是否外伤、长期姿势或运动损伤", "带既往影像和风湿指标检查"],
    treatment: ["医生可能进行体格检查、影像或炎症指标检查", "治疗方向可能包括休息、止痛、康复训练、抗炎或专科进一步评估"]
  }
};

const departments = [
  ["急", "急诊", "处理胸痛、呼吸困难、严重外伤、意识障碍、大出血等急危重症。"],
  ["呼", "呼吸内科", "咳嗽、气喘、肺炎、哮喘、慢阻肺、胸闷等呼吸系统问题。"],
  ["消", "消化内科", "胃痛、腹泻、呕吐、反酸、肝胆胰和肠胃相关症状。"],
  ["心", "心内科", "胸痛、心悸、高血压、冠心病、心律失常等心血管问题。"],
  ["神", "神经内科", "头痛、头晕、肢体麻木无力、癫痫、卒中风险评估。"],
  ["皮", "皮肤科", "皮疹、瘙痒、痤疮、湿疹、荨麻疹、真菌感染等。"],
  ["妇", "妇产科", "月经异常、阴道出血、孕期不适、妇科炎症和产检相关。"],
  ["儿", "儿科", "儿童发热、咳嗽、腹泻、皮疹、生长发育和儿童用药咨询。"]
];

const seedPosts = [
  {
    title: "孩子发热时我先整理了体温记录",
    symptom: "发热",
    body: "医生看体温曲线和精神状态很快判断了下一步检查。后来我每次就诊前都会记录最高体温、退烧药时间和孩子喝水情况。",
    time: "精选经验"
  },
  {
    title: "胸闷不要先在网上等答案",
    symptom: "胸痛/胸闷",
    body: "家人有一次胸闷出汗，直接去了急诊，医生先做心电图和抽血。这个经历让我知道胸痛胸闷要优先排急症。",
    time: "精选经验"
  }
];

const severity = document.querySelector("#severity");
const severityValue = document.querySelector("#severityValue");
const triageForm = document.querySelector("#triageForm");
const result = document.querySelector("#result");
const postForm = document.querySelector("#postForm");
const postList = document.querySelector("#postList");
const departmentGrid = document.querySelector("#departmentGrid");
const riskLabel = document.querySelector("#riskLabel");
const riskBar = document.querySelector("#riskBar");
const quickButtons = document.querySelectorAll("[data-symptom]");
const filterButtons = document.querySelectorAll("[data-filter]");
const heroSearch = document.querySelector("#heroSearch");
const heroSearchButton = document.querySelector("#heroSearchButton");
const healthScore = document.querySelector("#healthScore");
const heroRiskText = document.querySelector("#heroRiskText");
const overviewStatus = document.querySelector("#overviewStatus");
const overviewScore = document.querySelector("#overviewScore");
const overviewHint = document.querySelector("#overviewHint");
const overviewTrack = document.querySelector("#overviewTrack");
const overviewDot = document.querySelector("#overviewDot");
const scoreLabel = document.querySelector("#scoreLabel");
const selectedSymptomText = document.querySelector("#selectedSymptomText");
const selectedSeverityText = document.querySelector("#selectedSeverityText");
const selectedRedFlagText = document.querySelector("#selectedRedFlagText");
let activeFilter = "all";
let lastSummary = "";
let hasStartedAssessment = false;

severity.addEventListener("input", () => {
  hasStartedAssessment = true;
  severityValue.textContent = `${severity.value} / 10`;
  updateRiskMeter();
});

function getRedFlags() {
  return [...document.querySelectorAll("input[name='redFlag']:checked")].map((item) => item.value);
}

function currentRiskScore() {
  const score = Number(severity.value);
  const redFlags = getRedFlags();
  const symptomKey = document.querySelector("#symptom").value;
  const group = document.querySelector("#group").value;
  let risk = score * 8;
  if (symptomKey === "chest") risk += 22;
  if (redFlags.length) risk += redFlags.length * 18;
  if (group === "child" || group === "pregnant" || group === "elderly") risk += 10;
  return Math.min(100, Math.max(12, risk));
}

function updateRiskMeter() {
  const risk = currentRiskScore();
  const redFlags = getRedFlags();
  const symptomSelect = document.querySelector("#symptom");
  const symptomText = symptomSelect.options[symptomSelect.selectedIndex].text;
  riskBar.style.width = `${risk}%`;
  const score = Math.max(45, 100 - Math.round(risk * 0.45));
  if (selectedSymptomText) selectedSymptomText.textContent = hasStartedAssessment ? symptomText : "未选择";
  if (selectedSeverityText) selectedSeverityText.textContent = hasStartedAssessment ? `${severity.value} / 10` : "4 / 10";
  if (selectedRedFlagText) selectedRedFlagText.textContent = hasStartedAssessment ? `${redFlags.length} 项` : "0 项";
  if (hasStartedAssessment) {
    if (healthScore) healthScore.textContent = String(score);
    if (overviewScore) overviewScore.textContent = String(score);
    if (overviewStatus) overviewStatus.textContent = "已根据填写信息更新";
    if (overviewHint) overviewHint.textContent = "该指数只反映本次填写信息的风险程度，不代表真实体检数据。";
    if (overviewTrack) overviewTrack.style.width = `${score}%`;
    if (scoreLabel) scoreLabel.textContent = "本次评估指数";
    if (overviewDot) overviewDot.textContent = "●";
  } else {
    if (healthScore) healthScore.textContent = "--";
    if (heroRiskText) heroRiskText.textContent = "待填写";
    if (overviewScore) overviewScore.textContent = "--";
    if (overviewStatus) overviewStatus.textContent = "等待填写症状";
    if (overviewHint) overviewHint.textContent = "选择症状、严重程度和危险信号后，这里会实时显示初步风险状态。";
    if (overviewTrack) overviewTrack.style.width = "0%";
    if (scoreLabel) scoreLabel.textContent = "填写后生成";
    if (overviewDot) overviewDot.textContent = "○";
  }
  if (risk >= 76) {
    riskLabel.textContent = "高风险";
    if (hasStartedAssessment && heroRiskText) heroRiskText.textContent = "需急诊";
    riskLabel.style.color = "#ba1a1a";
    riskBar.style.background = "#ba1a1a";
  } else if (risk >= 52) {
    riskLabel.textContent = "需尽快就医";
    if (hasStartedAssessment && heroRiskText) heroRiskText.textContent = "需关注";
    riskLabel.style.color = "#8a5a00";
    riskBar.style.background = "#d59a00";
  } else {
    riskLabel.textContent = "低风险";
    if (hasStartedAssessment && heroRiskText) heroRiskText.textContent = "良好";
    riskLabel.style.color = "#006c49";
    riskBar.style.background = "#6ffbbe";
  }
}

function urgencyFor(symptomKey, score, redFlags, group) {
  const emergencySymptoms = symptomKey === "chest" || redFlags.length > 0;
  if (emergencySymptoms || score >= 9) {
    return {
      level: "建议立即急诊",
      className: "emergency",
      detail: "你填写的信息包含急症风险信号。请优先前往急诊或拨打当地急救电话，不建议等待线上交流结果。"
    };
  }

  if (score >= 7 || group === "pregnant" || group === "child" || group === "elderly") {
    return {
      level: "建议尽快就医",
      className: "soon",
      detail: "症状严重度或人群因素提示需要更谨慎处理，建议尽快预约门诊，变化加重时直接急诊。"
    };
  }

  return {
    level: "可预约门诊",
    className: "routine",
    detail: "目前更适合先挂相关门诊评估。若出现危险信号、持续加重或影响日常功能，请升级为急诊处理。"
  };
}

function renderList(items) {
  return `<ul class="info-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function causeItems(symptomKey) {
  const map = {
    fever: [["上呼吸道感染", 64], ["其他感染或炎症", 24], ["环境或免疫相关因素", 12]],
    cough: [["急性咽喉或气道刺激", 58], ["支气管炎/肺部感染", 30], ["过敏或哮喘相关", 12]],
    chest: [["心血管急症需排查", 48], ["呼吸系统问题", 32], ["胃食管或肌肉骨骼因素", 20]],
    abdomen: [["胃肠炎或消化不良", 65], ["胆胰或阑尾等腹部问题", 25], ["泌尿或妇科相关", 10]],
    head: [["偏头痛或紧张性头痛", 52], ["血压/睡眠/压力相关", 31], ["神经系统急症需排查", 17]],
    skin: [["过敏或荨麻疹", 56], ["感染或皮炎", 31], ["药物或免疫相关", 13]],
    urinary: [["尿路感染", 62], ["结石或泌尿系统刺激", 26], ["妇科或肾脏相关", 12]],
    period: [["内分泌或周期变化", 50], ["妇科炎症或结构性问题", 32], ["妊娠相关情况需排查", 18]],
    mental: [["压力和睡眠节律紊乱", 54], ["焦虑/抑郁相关", 34], ["躯体疾病或药物影响", 12]],
    pain: [["肌肉劳损或姿势相关", 55], ["关节炎症或退变", 30], ["风湿免疫或神经压迫", 15]]
  };
  return map[symptomKey] || map.fever;
}

function renderCauses(symptomKey) {
  return `<div class="cause-list">${causeItems(symptomKey)
    .map(
      ([name, value]) => `
      <article class="cause-item">
        <div class="cause-top"><span>${name}</span><span>${value}%</span></div>
        <div class="cause-bar"><span style="width:${value}%"></span></div>
      </article>`
    )
    .join("")}</div>`;
}

function lifestyleAdvice(symptomKey) {
  const general = [
    ["记录变化", "持续记录症状、体温、疼痛程度或睡眠变化，方便医生判断趋势。"],
    ["避免自行加药", "不要照抄他人药方，尤其不要自行叠加抗生素、激素或止痛药。"],
    ["及时升级就医", "若症状加重或出现危险信号，直接前往急诊。"]
  ];
  const custom = {
    abdomen: [["少食多餐", "避免辛辣、油腻或酸性食物，采用少食多餐。"], ["补充水分", "腹泻或呕吐时注意补液，出现脱水表现需就医。"], ["观察腹痛位置", "右下腹痛、持续加重或发热时应尽快就医。"]],
    mental: [["固定作息", "尽量保持规律睡眠，减少睡前屏幕刺激。"], ["减少刺激物", "下午后减少咖啡因和酒精摄入。"], ["寻求支持", "若出现自伤想法或行为失控，应立即寻求专业帮助。"]],
    cough: [["保持水分", "温水和适当湿度可缓解咽喉不适。"], ["观察呼吸", "若喘憋、嘴唇发紫或咳血，应急诊。"], ["避免烟雾刺激", "减少烟雾、粉尘和冷空气刺激。"]]
  };
  return custom[symptomKey] || general;
}

function renderAdvice(symptomKey) {
  return `<div class="advice-list">${lifestyleAdvice(symptomKey)
    .map(([title, body]) => `<article class="advice-item"><h3>${title}</h3><p>${body}</p></article>`)
    .join("")}</div>`;
}

function medicineSuggestions(symptomKey, data, urgency) {
  const base = {
    fever: [
      ["一级参考", "对乙酰氨基酚", "发热或轻中度疼痛时常见的退热止痛方向", "中", "避免与多个含同成分感冒药叠加，肝病、饮酒较多或孕产期人群需先咨询医生。"],
      ["二级参考", "布洛芬", "发热、头痛、肌肉酸痛等疼痛炎症方向", "中", "胃病、肾病、心血管风险、孕晚期或正在使用抗凝药者需谨慎。"],
      ["不建议自行使用", "抗生素", "仅在医生判断细菌感染时考虑", "高", "普通病毒性感冒或多数发热不需要自行使用抗生素。"]
    ],
    cough: [
      ["一级参考", "补液/含片/鼻腔护理类", "咽痛、干咳或轻度上呼吸道不适的支持处理方向", "低", "如果呼吸困难、咳血、高热不退，应直接就医。"],
      ["二级参考", "抗过敏药物", "伴打喷嚏、流涕、眼痒时可与药师咨询", "中", "可能嗜睡，驾驶、老人、儿童用药需谨慎。"],
      ["不建议自行使用", "抗生素", "需医生判断是否细菌感染", "高", "咳嗽不等于需要抗生素。"]
    ],
    chest: [
      ["急诊优先", "不建议自行用药等待", "胸痛胸闷首先排除心肺急症", "高", "胸痛伴出汗、恶心、呼吸困难、放射痛时应立即急诊。"],
      ["医生评估后", "心血管相关药物", "需心电图、心肌酶等检查后判断", "高", "不建议根据网络信息自行服用或停用心血管药。"]
    ],
    abdomen: [
      ["一级参考", "口服补液盐", "腹泻、呕吐后补液支持方向", "低", "儿童、老人、孕产期或明显脱水需尽快就医。"],
      ["二级参考", "奥美拉唑等抑酸药", "反酸、烧心、胃酸相关不适可咨询医生/药师", "中", "黑便、呕血、吞咽困难、持续腹痛不能只靠抑酸药处理。"],
      ["不建议自行使用", "止泻药或抗生素", "需要先判断感染、出血或外科腹痛风险", "高", "血便、发热或剧烈腹痛时自行止泻可能掩盖病情。"]
    ],
    head: [
      ["一级参考", "对乙酰氨基酚", "轻中度头痛的常见止痛方向", "中", "避免叠加含同成分药物，频繁头痛需就医评估。"],
      ["二级参考", "布洛芬", "炎症或肌肉紧张相关疼痛方向", "中", "胃病、肾病、心血管风险人群需谨慎。"],
      ["急诊优先", "不建议自行止痛等待", "突发最严重头痛或伴神经症状", "高", "口角歪斜、肢体无力、意识改变时应急诊。"]
    ],
    skin: [
      ["一级参考", "西替利嗪等抗过敏药", "瘙痒、荨麻疹、过敏性鼻眼症状方向", "中", "可能嗜睡；儿童、孕产期、老人需咨询医生或药师。"],
      ["二级参考", "外用舒缓/保湿类", "轻度皮肤屏障受损或干痒支持护理", "低", "皮疹快速扩散、起泡、黏膜受累或伴高热需就医。"],
      ["不建议自行使用", "激素药膏/抗生素药膏", "需判断皮炎、感染或药疹类型", "高", "长期或错误使用可能加重问题。"]
    ],
    urinary: [
      ["医生评估后", "抗菌药物", "尿路感染需尿常规/尿培养等判断", "高", "不要自行购买抗生素，孕期、发热腰痛或血尿应尽快就医。"],
      ["一级参考", "补水与观察", "轻微尿路刺激时的支持处理方向", "低", "若症状持续、发热或腰痛，不应只靠喝水观察。"]
    ],
    period: [
      ["医生评估后", "止痛或止血相关药物", "月经痛、异常出血需结合病因判断", "中", "可能怀孕、出血量大、晕厥或剧烈腹痛时应尽快就医。"],
      ["不建议自行使用", "激素类药物", "需妇科医生评估后决定", "高", "不建议自行调经、停药或换药。"]
    ],
    mental: [
      ["非药物优先", "睡眠卫生与心理支持", "规律作息、减少刺激物、心理咨询等方向", "低", "出现自伤想法、幻觉或行为失控需立即寻求帮助。"],
      ["医生评估后", "助眠/抗焦虑/抗抑郁药", "需精神心理科评估后决定", "高", "不建议自行购买、加量、停药或混用。"]
    ],
    pain: [
      ["一级参考", "外用止痛贴/凝胶类", "轻度肌肉劳损或局部疼痛可咨询药师", "低", "皮肤破损、过敏或不明原因疼痛需谨慎。"],
      ["二级参考", "布洛芬等非甾体抗炎药", "关节痛、肌肉痛、炎症疼痛方向", "中", "胃病、肾病、心血管风险或抗凝药使用者需先咨询医生。"],
      ["急诊优先", "不建议自行止痛等待", "外伤、下肢无力、大小便异常", "高", "可能存在骨折、神经压迫或其他急症风险。"]
    ]
  };
  let list = base[symptomKey] || [];
  if (urgency.className === "emergency") {
    list = [["急诊优先", "暂不建议自行用药", "当前信息包含急症风险，应先排除危险情况", "高", "请优先前往急诊或拨打当地急救电话。"], ...list].slice(0, 4);
  }
  return list;
}

function renderMedicineAnalysis(symptomKey, data, urgency) {
  const suggestions = medicineSuggestions(symptomKey, data, urgency);
  const riskScore = currentRiskScore();
  const redFlagCount = data.redFlags.length;
  return `
    <div class="medicine-analysis">
      <div class="analysis-summary">
        <div><strong>${suggestions.length}</strong><span>参考方向</span></div>
        <div><strong>${redFlagCount}</strong><span>危险信号</span></div>
        <div><strong>${riskScore}</strong><span>风险分</span></div>
      </div>
      <div class="auto-medicine-grid">
        ${suggestions
          .map(
            ([level, name, reason, risk, warning]) => `
            <article class="auto-medicine-card risk-${risk}">
              <div class="medicine-card-head">
                <span>${level}</span>
                <b>${risk}风险</b>
              </div>
              <h3>${name}</h3>
              <p>${reason}</p>
              <small>${warning}</small>
            </article>`
          )
          .join("")}
      </div>
      <p class="risk-note">以上为用药咨询参考，不是处方。请把这些方向带给医生或药师确认，尤其是儿童、孕产期、老人、慢病和正在服药人群。</p>
    </div>
  `;
}

function createSummary(data, info, urgency) {
  const redFlagText = data.redFlags.length ? data.redFlags.join("、") : "未勾选";
  return `主诉：${info.name}，严重程度 ${data.score}/10，持续时间：${data.durationText}
人群：${data.groupText}，年龄：${data.age || "未填写"}
危险信号：${redFlagText}
补充描述：${data.notes || "未填写"}
建议方向：${urgency.level}；优先科室：${info.departments.join("、")}`;
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function activateQuickButton(symptomKey) {
  quickButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.symptom === symptomKey);
  });
}

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    hasStartedAssessment = true;
    document.querySelector("#symptom").value = button.dataset.symptom;
    activateQuickButton(button.dataset.symptom);
    updateRiskMeter();
    showToast(`已选择：${button.textContent}`);
  });
});

document.querySelector("#symptom").addEventListener("change", (event) => {
  hasStartedAssessment = true;
  activateQuickButton(event.target.value);
  updateRiskMeter();
});

document.querySelector("#group").addEventListener("change", () => {
  hasStartedAssessment = true;
  updateRiskMeter();
});
document.querySelectorAll("input[name='redFlag']").forEach((item) => {
  item.addEventListener("change", () => {
    hasStartedAssessment = true;
    updateRiskMeter();
  });
});

function applySearchSymptom() {
  const value = (heroSearch?.value || "").trim();
  if (!value) return;
  hasStartedAssessment = true;
  const rules = [
    [/胸|心悸|胸闷|胸痛/, "chest"],
    [/胃|腹|肚|拉肚|腹泻|呕吐|恶心|消化/, "abdomen"],
    [/头|晕|偏头痛/, "head"],
    [/咳|嗓|咽|喉/, "cough"],
    [/烧|热|发热|体温/, "fever"],
    [/皮|疹|痒|过敏/, "skin"],
    [/尿|小便/, "urinary"],
    [/月经|妇科|孕/, "period"],
    [/失眠|焦虑|情绪|抑郁/, "mental"],
    [/腰|背|关节|腿|肩/, "pain"]
  ];
  const match = rules.find(([pattern]) => pattern.test(value));
  if (match) {
    document.querySelector("#symptom").value = match[1];
    document.querySelector("#notes").value = value;
    activateQuickButton(match[1]);
    updateRiskMeter();
    document.querySelector("#triage").scrollIntoView({ behavior: "smooth", block: "start" });
    showToast(`已根据“${value}”匹配症状`);
  } else {
    document.querySelector("#notes").value = value;
    document.querySelector("#triage").scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("已填入补充描述，请继续完善信息");
  }
}

heroSearchButton?.addEventListener("click", applySearchSymptom);
heroSearch?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    applySearchSymptom();
  }
});

triageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const symptomKey = document.querySelector("#symptom").value;
  hasStartedAssessment = true;
  const info = symptomMap[symptomKey];
  const score = Number(severity.value);
  const redFlags = getRedFlags();
  const groupSelect = document.querySelector("#group");
  const durationSelect = document.querySelector("#duration");
  const data = {
    score,
    redFlags,
    groupText: groupSelect.options[groupSelect.selectedIndex].text,
    durationText: durationSelect.options[durationSelect.selectedIndex].text,
    age: document.querySelector("#age").value.trim(),
    notes: document.querySelector("#notes").value.trim()
  };
  const urgency = urgencyFor(symptomKey, score, redFlags, groupSelect.value);
  const summary = createSummary(data, info, urgency);
  lastSummary = summary;

  result.className = "result-card";
  result.innerHTML = `
    <div class="urgency ${urgency.className}">
      <h3>${urgency.level}</h3>
      <p>${urgency.detail}</p>
    </div>
    <div>
      <h3>建议优先考虑的科室</h3>
      <div class="pill-row">${info.departments.map((item) => `<span class="pill">${item}</span>`).join("")}</div>
    </div>
    <div>
      <h3>可能原因分析</h3>
      ${renderCauses(symptomKey)}
      <p class="risk-note">分析结果仅供就医前参考，不是最终诊断。</p>
    </div>
    <div>
      <h3>建议就医路径</h3>
      <div class="path-steps">
        <article class="path-step"><span>1</span><h3>先判断急症</h3><p>若出现危险信号，优先急诊。</p></article>
        <article class="path-step"><span>2</span><h3>整理病情</h3><p>记录时间、程度、用药和过敏史。</p></article>
        <article class="path-step"><span>3</span><h3>带摘要就诊</h3><p>把下方摘要给医生快速查看。</p></article>
      </div>
    </div>
    <div>
      <h3>需要警惕</h3>
      ${renderList(info.watch)}
    </div>
    <div>
      <h3>就诊前准备</h3>
      ${renderList(info.prep)}
    </div>
    <div>
      <h3>可能的检查和治疗方向</h3>
      ${renderList(info.treatment)}
      <p class="risk-note">具体诊断、药物和剂量必须由医生结合检查结果决定。</p>
    </div>
    <div>
      <h3>自动用药参考与风险分析</h3>
      ${renderMedicineAnalysis(symptomKey, data, urgency)}
    </div>
    <div>
      <h3>生活方式建议</h3>
      ${renderAdvice(symptomKey)}
    </div>
    <div>
      <h3>给医生看的摘要</h3>
      <div class="summary-box">${summary}</div>
    </div>
    <div class="result-actions">
      <button class="copy-button" type="button" id="copySummary">复制就诊摘要</button>
      <button class="reset-button" type="button" id="resetTriage">重新填写</button>
    </div>
  `;
  updateRiskMeter();
  document.querySelector("#copySummary").addEventListener("click", copySummary);
  document.querySelector("#resetTriage").addEventListener("click", () => {
    triageForm.reset();
    hasStartedAssessment = false;
    severityValue.textContent = "4 / 10";
    activateQuickButton("");
    updateRiskMeter();
    result.className = "result-empty";
    result.textContent = "填写左侧信息后，这里会显示建议科室、紧急程度、就诊前准备和可给医生看的摘要。";
  });
});

async function copySummary() {
  if (!lastSummary) return;
  try {
    await navigator.clipboard.writeText(lastSummary);
    showToast("就诊摘要已复制");
  } catch {
    showToast("已生成摘要，可手动选中文字复制");
  }
}

function loadPosts() {
  try {
    const posts = JSON.parse(localStorage.getItem("triagePosts"));
    return posts && posts.length ? posts : seedPosts.map((post, index) => ({ ...post, likes: index === 0 ? 24 : 18 }));
  } catch {
    return seedPosts.map((post, index) => ({ ...post, likes: index === 0 ? 24 : 18 }));
  }
}

function savePosts(posts) {
  localStorage.setItem("triagePosts", JSON.stringify(posts));
}

function renderPosts() {
  const posts = loadPosts().filter((post) => activeFilter === "all" || post.symptom === activeFilter);
  postList.innerHTML = posts
    .map(
      (post, index) => `
      <article class="post-card" data-post-index="${index}">
        <div class="post-meta"><span>${post.symptom}</span><span>${post.time}</span></div>
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <div class="post-actions">
          <button class="like-button" type="button" data-like-title="${post.title}">有帮助 ${post.likes || 0}</button>
          <span class="post-meta">匿名分享</span>
        </div>
      </article>`
    )
    .join("") || `<article class="post-card"><h3>暂时没有相关经验</h3><p>你可以发布第一条匿名经验，帮助后来的人少走弯路。</p></article>`;
  document.querySelectorAll("[data-like-title]").forEach((button) => {
    button.addEventListener("click", () => likePost(button.dataset.likeTitle, button));
  });
}

function likePost(title, button) {
  const posts = loadPosts();
  const post = posts.find((item) => item.title === title);
  if (!post || button.classList.contains("liked")) return;
  post.likes = (post.likes || 0) + 1;
  button.classList.add("liked");
  button.textContent = `有帮助 ${post.likes}`;
  savePosts(posts);
  showToast("已标记有帮助");
}

postForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const posts = loadPosts();
  const body = document.querySelector("#postBody").value.trim();
  const drugRiskWords = ["剂量", "停药", "换药", "处方", "抗生素", "激素"];
  const hasDrugRisk = drugRiskWords.some((word) => body.includes(word));
  const post = {
    title: document.querySelector("#postTitle").value.trim(),
    symptom: document.querySelector("#postSymptom").value,
    body: hasDrugRisk ? `${body}（平台提示：药物相关内容请咨询医生或药师，不建议他人照抄。）` : body,
    time: "刚刚发布",
    likes: 0
  };
  posts.unshift(post);
  savePosts(posts.slice(0, 12));
  postForm.reset();
  renderPosts();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderPosts();
  });
});

departmentGrid.innerHTML = departments
  .map(
    ([icon, title, body]) => `
    <article class="department-card">
      <span>${icon}</span>
      <h3>${title}</h3>
      <p>${body}</p>
    </article>`
  )
  .join("");

renderPosts();
updateRiskMeter();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
