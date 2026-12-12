const DETAILS = {
  "srv-geo": {
    tag: "01 / 地质矿产技术服务",
    title: "地质矿产遥感调查与资源评估",
    desc: "依托高分辨率遥感影像与地学专家解译体系，为矿产勘查与大型工程建设提供权威地质依据。",
    points: [
      "遥感地质调查与大比例尺遥感地质填图",
      "建设项目压覆矿产资源储量评估报告编制",
      "矿山资源储量动态核查与保有储量监测",
      "煤炭及新能源矿产资源潜力区遥感勘查"
    ]
  },
  "srv-eng": {
    tag: "02 / 工程地质遥感应用",
    title: "重大线性工程选线与地灾防治",
    desc: "结合多源卫星影像、DEM 地形分析与野外查证，降低公路、铁路、电网及管线工程地质风险。",
    points: [
      "公路、铁路、特高压电网、天然气管线工程地质选线",
      "滑坡、泥石流等地质灾害危险性评估与工程治理方案",
      "矿山采空区时空分布调查、塌陷评价与预警",
      "区域遥感水文地质调查与地下水资源分析"
    ]
  },
  "srv-eco": {
    tag: "03 / 生态环境遥感应用",
    title: "生态环境地质调查与修复监测",
    desc: "围绕生态保护红线、矿山治理区与农田环境，提供长时序遥感定量反演与动态评估。",
    points: [
      "区域生态环境地质本底调查与长时序动态监测",
      "矿山生态修复工程成效遥感核查与植被恢复评估",
      "重大建设项目施工期与运营期生态环境影响评价",
      "农业面源污染与土壤重金属污染防治技术支持"
    ]
  },
  "soft-goaf": {
    tag: "05 / 地理信息系统研发",
    title: "矿山采空区信息管理系统",
    desc: "整合采空区三维空间边界、地表沉降 InSAR 数据与风险等级评价模型，实现采空区可视化监管。",
    points: ["采空区二维/三维空间一张图展示", "重点区域形变监测与风险预警阈值告警", "历史资料归档检索与治理工程进度跟踪"]
  },
  "soft-archive": {
    tag: "05 / 地理信息系统研发",
    title: "地质资料信息管理系统",
    desc: "解决地质勘查成果图件、钻孔柱状图与报告文档分散难题，建立统一的空间化档案库。",
    points: ["基于地理位置快速检索历史地质报告与图件", "支持多格式矢量图斑、栅格影像在线预览", "权限分级管理与项目成果一键归档导出"]
  },
  "soft-eco": {
    tag: "05 / 地理信息系统研发",
    title: "生态环境信息管理系统",
    desc: "面向环保与自然资源部门，融合卫星反演指标与地面监测站数据，实现生态质量一张图评估。",
    points: ["植被覆盖度、水体与土壤指标多期对比", "重点生态修复项目全周期台账监管", "自动生成周期性监测专题分析简报"]
  },
  "soft-road": {
    tag: "05 / 地理信息系统研发",
    title: "公路信息管理系统",
    desc: "服务交通勘察设计与运维养护部门，将沿线地质隐患、高边坡与路线工程参数集成管理。",
    points: ["公路沿线不良地质体与边坡风险点空间标注", "路线方案比选与地质选线辅助决策", "灾毁隐患巡查记录与养护工程联动管理"]
  },
  "soft-smartmine": {
    tag: "05 / 地理信息系统研发",
    title: "智慧矿山综合信息系统",
    desc: "融合“空天地”多源感知数据，为煤炭及金属矿山打造安全、绿色、数字化综合管控底座。",
    points: ["露天矿边坡形变与采剥进度无人机/卫星协同监测", "矿区生态环境、排土场复垦动态监控", "多系统数据汇聚与可视化指挥大屏"]
  },
  "dom-land": {
    tag: "应用领域 01",
    title: "国土资源调查与监管",
    desc: "利用多时相高分卫星影像，快速识别土地利用变化、耕地保护及建设用地边界变动。",
    points: ["土地利用现状分类与动态变更提取", "违法用地疑似图斑遥感自动筛查", "国土空间规划基础底图制作与核验"]
  },
  "dom-survey": {
    tag: "应用领域 02",
    title: "地质勘查与构造解译",
    desc: "发挥地学专业背景优势，通过卫星波段组合与蚀变信息提取辅助找矿与区域地质填图。",
    points: ["线环形构造解译与成矿远景区划定", "遥感岩性与矿化蚀变异常信息提取", "野外地质踏勘路线优化与精准查证"]
  },
  "dom-mineral": {
    tag: "应用领域 03",
    title: "矿产资源评估与核查",
    desc: "为大型基础设施建设及矿山企业提供合规、严谨的压覆矿产评估与储量核查报告。",
    points: ["公路/铁路/园区压覆矿产资源储量评估报告", "矿产资源开发利用与储量核查报告", "矿权边界与资源开发动态遥感监管"]
  },
  "dom-coal": {
    tag: "应用领域 04",
    title: "煤炭及能源矿产服务",
    desc: "深耕煤炭、煤层气及新能源矿产勘查，提供从资源勘查到采空区治理的全链条服务。",
    points: ["煤炭及新能源矿产地质勘查技术服务", "煤田采空区调查、地面塌陷危险性评价", "矿区火区监测与智慧矿山平台研发"]
  },
  "dom-grid": {
    tag: "应用领域 05",
    title: "电网工程遥感选线与监测",
    desc: "结合卫星立体测图与无人机精细化巡检，提升特高压及配电网工程建设安全性。",
    points: ["输电线路走廊工程地质条件综合评价与选线", "塔基周边滑坡、采空区等隐患遥感排查", "复杂山区电网通道三维地形建模与避险设计"]
  },
  "dom-route": {
    tag: "应用领域 06",
    title: "公路铁路选线工程地质",
    desc: "在预可研、可研及初设阶段提供大范围廊带工程地质遥感解译，避让重大不良地质体。",
    points: ["长距离公路、铁路及油气管线走廊带选线", "沿线断裂带、崩滑流及岩溶发育区精准圈定", "工程地质遥感专题图与选线比选论证报告"]
  },
  "dom-eco": {
    tag: "应用领域 07",
    title: "生态环境地质调查与修复",
    desc: "针对矿山闭坑修复、边坡治理及工程扰动区，提供调查、治理设计与长期监测服务。",
    points: ["矿山地质环境调查、生态修复成效追踪", "建设项目生态环境评价与水土保持监测", "土壤污染调查与重金属防治咨询"]
  },
  "dom-city": {
    tag: "应用领域 08",
    title: "城市地质与空间安全",
    desc: "支撑城市更新与地下空间开发，提供地表沉降监测与城市工程地质信息底座。",
    points: ["城市群地表沉降长时序 InSAR 监测预警", "城市地下空间开发地质适宜性评价", "城市三维地质与基础设施安全管理平台"]
  }
};

const modal = document.getElementById("detail-modal");
const mTag = document.getElementById("modal-tag");
const mTitle = document.getElementById("modal-title");
const mDesc = document.getElementById("modal-desc");
const mPoints = document.getElementById("modal-points");

function openDetail(key) {
  const item = DETAILS[key];
  if (!item) return;
  mTag.textContent = item.tag;
  mTitle.textContent = item.title;
  mDesc.textContent = item.desc;
  mPoints.innerHTML = item.points.map((p) => `<li>${p}</li>`).join("");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeDetail() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-detail]").forEach((el) => {
  el.addEventListener("click", () => openDetail(el.dataset.detail));
});

document.getElementById("modal-close").addEventListener("click", closeDetail);
document.getElementById("modal-contact-btn").addEventListener("click", closeDetail);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeDetail();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDetail();
});