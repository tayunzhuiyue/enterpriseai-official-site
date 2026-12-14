import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronDown,
  CirclePlay,
  Clock3,
  Database,
  Factory,
  FileCheck2,
  Globe2,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  Maximize2,
  Network,
  Play,
  ShieldCheck,
  Sparkles,
  Waypoints,
  X,
} from 'lucide-react'
import BookingForm from './BookingForm.jsx'
import './styles.css'

const businessEmail = 'wuxb@enterpriseai.com.cn'
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`

const videos = [
  {
    id: 'hangcha',
    category: '知识问答 · 售前售后',
    client: '杭叉',
    name: '杭叉售前售后智能助手',
    title: '把产品知识，交到每一位服务人员手中。',
    description:
      '面向叉车售前咨询与售后服务，快速调用产品资料与维修知识，让一线人员更快找到有依据的答案。',
    src: assetUrl('videos/hangcha-service.mp4'),
    duration: '00:26',
    tone: 'lime',
    icon: MessageCircle,
  },
  {
    id: 'jifeng',
    category: '对话式问数 · 业务分析',
    client: '继峰',
    name: '继峰系统 · 智能问数',
    title: '直接提问，让经营数据自己回答。',
    description:
      '用自然语言查询经营数据，获取销售分析、报表与看板，帮助业务团队更快找到需要的指标。',
    src: assetUrl('videos/jifeng-data-agent.mp4'),
    duration: '00:54',
    tone: 'blue',
    icon: Database,
  },
  {
    id: 'siruiyi',
    category: '质量数据 · 智能分析',
    client: '思瑞奕',
    name: '思瑞奕 AOI 品质数据',
    title: '从海量检测数据，到可追溯的质量洞察。',
    description:
      '用智能体连接 AOI 检测数据、统计图表与质量知识，助力制造团队发现异常、追踪批次、分析质量问题。',
    src: assetUrl('videos/siruiyi-quality.mp4'),
    duration: '00:40',
    tone: 'violet',
    icon: Factory,
  },
  {
    id: 'liming',
    category: '供应计划 · 智能预测',
    client: '浙江黎明',
    name: '浙江黎明 · 喷嘴事业部智能体',
    title: '把 AI 预测，嵌入真实生产计划之中。',
    description:
      '按客户和零件查看未来 13 周的发货预测、趋势和风险提示，支持计划员核对并调整建议。',
    src: assetUrl('videos/zhejiang-liming-forecast.mp4'),
    duration: '00:35',
    tone: 'amber',
    icon: Waypoints,
  },
]

const products = [
  {
    name: '企业知识底座',
    icon: Database,
    text: '让每一份答案都有据可查。',
    items: [
      '26+ 种格式，多模态解析',
      '向量 · 全文 · 图谱协同检索',
      'Context API 与 Knowledge MCP',
    ],
  },
  {
    name: '智能体中心',
    icon: BrainCircuit,
    text: '让智能体接得住真实任务。',
    items: [
      'OrbWork 独立 Pod 工作台',
      '企业与第三方智能体纳管',
      '从任务编排到交付成果',
    ],
  },
  {
    name: '能力供给层',
    icon: Network,
    text: '让数据与业务系统连接起来。',
    items: [
      'MCP 网关连接 ERP / PLM / CRM',
      '分步授权，管好每次工具调用',
      '将岗位经验沉淀为 Skill',
    ],
  },
  {
    name: '明鉴模型安全网关',
    icon: ShieldCheck,
    text: '让每一次模型调用看得见。',
    items: [
      '统一纳管私有模型与主流模型',
      '智能路由 · 脱敏 · 配额流控',
      '密钥托管与部门成本核算',
    ],
  },
  {
    name: '全栈统一治理',
    icon: Layers3,
    text: '让人、知识、工具、模型权限一致。',
    items: [
      '支持飞书 / 钉钉 / 企微同步',
      '知识 · 工具 · 模型 · 数据权限',
      '全链路留痕审计',
    ],
  },
]

const industryScenarios = [
  {
    id: 'research',
    stage: '研',
    label: '研发设计',
    focus: '主机厂需求解析',
    title: '从客户 SOR 到可复核的设计输入',
    description:
      '自动解析主机厂技术要求（SOR），结合企业标准与历史试验报告进行差异比对，辅助研发团队形成可溯源的设计与验证输入。',
    steps: [
      '主机厂 SOR 原文、企业标准、历史试验报告',
      '企业知识底座（26+ 格式解析与 Context API）',
      '项目负责人、研发与试验工程师核对条款原文',
      '需求解析报告与工程 BOM 草案',
    ],
  },
  {
    id: 'production',
    stage: '产',
    label: '生产准备',
    focus: '图纸与物料标准化',
    title: '把图纸与物料数据交给生产准备团队',
    description:
      '识别零件图纸中的品号、机种、版本与工艺标注，提取 BOM 明细并对比历史版本，生成待确认的标准工程文件。',
    steps: [
      '零件图纸、版本变更单、历史物料主数据',
      '多模态解析引擎与 Skill 中心标准化模板',
      '工程数据与工艺准备人员确认变更项',
      '归档图纸台账与标准化 BOM 文件',
    ],
  },
  {
    id: 'supply',
    stage: '供',
    label: '供应计划',
    focus: '滚动发货与补发预警',
    title: '结合库存与发运约束更新 12 周滚动计划',
    description:
      '对接历史装机量、库存水位、在途数据与最小发货量规则，推演 12 周滚动发货计划并给出缺口补发提醒。',
    steps: [
      '历史需求、库存水位、在途与发运规则',
      '通过 MCP 网关对接 ERP 和库存数据，由业务智能体推演',
      '计划与物流人员审核并确认异常缺口',
      '12 周滚动发货计划、补发提醒与发货申请单',
    ],
  },
  {
    id: 'sales',
    stage: '销',
    label: '项目报价',
    focus: '前期快速核价与成本复核',
    title: '从相似车型参考价到正式成本核算',
    description:
      '项目前期检索相似车型的历史报价与 BOM 成本，正式报价阶段结合材料、工艺与企业核价公式生成标准报价表。',
    steps: [
      '车型配置要求、历史 BOM、材料与工艺定额',
      '企业知识底座与企业核价计算 Skill',
      '核价工程师与成本团队复核毛利与公式项',
      '初期参考报价或正式项目成本报价表',
    ],
  },
  {
    id: 'service',
    stage: '服',
    label: '维修支持',
    focus: '现场知识溯源问答',
    title: '为现场设备维修找到带来源的准确依据',
    description:
      '一线维修与质量人员按角色权限检索设备手册、历史故障案例与质量规范，核对原文出处后开展排障。',
    steps: [
      '现场故障现象、设备维保手册、质量规范',
      'Knowledge MCP 受控检索（文档与片段级权限）',
      '现场设备维修与质量管理人员核对操作规范',
      '带原文页码引用的维修指导与点检记录',
    ],
  },
]

const industryStepLabels = ['输入资料', '底座调用', '人工复核', '业务交付']

const faqs = [
  [
    '你们提供标准产品，还是项目定制？',
    '两种都可以。企业可以采购平台自行构建智能体，也可以在标准平台基础上，结合研、产、供、销、服的实际流程进行场景定制。',
  ],
  [
    '支持哪些私有化部署方式？',
    '支持企业一体机、专有云或 VPC、离线部署包，并可适配信创环境与国产算力，满足内网部署需求。',
  ],
  [
    '企业可以接入自己的模型与智能体吗？',
    '可以。平台统一接入企业私有模型及 OpenAI 兼容的模型服务。企业或第三方构建的智能体，也可以通过 API 或 SDK 注册纳管，复用权限与审计。',
  ],
  [
    '如何保障知识与工具的访问权限？',
    '平台支持组织同步和单点登录，并对知识、工具、模型和业务数据设置权限。知识通过 Context API 与 Knowledge MCP 等协议化接口供给。',
  ],
  [
    '企业可以用现有资料开始试点吗？',
    '可以。从一项清晰的业务任务和现有资料开始，共同梳理 AI 可辅助的环节、知识依据、系统对接与人工复核方式。',
  ],
]

function Logo({ inverted = false }) {
  return (
    <a
      href="#home"
      className={`brand ${inverted ? 'brand--light' : ''}`}
      aria-label="EnterpriseAI 爱助手首页"
    >
      <img
        src={assetUrl(inverted ? 'assets/logo-dark-background.png' : 'assets/logo.png')}
        alt="EnterpriseAI"
        className="brand__image"
      />
      <span className="brand__divider" />
    </a>
  )
}

function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
  ...props
}) {
  return (
    <Tag
      className={`reveal ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}

function IndustryScenarios() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabsRef = useRef(null)

  function handleTabKey(event, index) {
    const last = industryScenarios.length - 1
    const targets = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }
    const next = targets[event.key]
    if (!Number.isInteger(next)) return
    event.preventDefault()
    setActiveIndex(next)
    tabsRef.current.children[next].focus()
  }

  return (
    <>
      <div
        className="industry-tabs"
        ref={tabsRef}
        role="tablist"
        aria-label="制造业业务环节"
      >
        {industryScenarios.map(({ id, stage, label }, index) => (
          <button
            type="button"
            role="tab"
            id={`industry-tab-${id}`}
            aria-controls={`industry-panel-${id}`}
            aria-selected={activeIndex === index}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleTabKey(event, index)}
            key={id}
          >
            <strong>{stage}</strong>
            <span>{label}</span>
          </button>
        ))}
      </div>
      {industryScenarios.map(
        ({ id, label, focus, title, description, steps }, index) => (
          <div
            className="industry-panel"
            role="tabpanel"
            id={`industry-panel-${id}`}
            aria-labelledby={`industry-tab-${id}`}
            hidden={activeIndex !== index}
            tabIndex={0}
            key={id}
          >
            <div className="industry-panel__intro">
              <p className="industry-panel__label">
                {label} · {focus}
              </p>
              <h3>{title}</h3>
              <p className="industry-panel__description">{description}</p>
            </div>
            <dl className="industry-panel__steps">
              {steps.map((step, stepIndex) => (
                <div key={industryStepLabels[stepIndex]}>
                  <dt>
                    <span aria-hidden="true">0{stepIndex + 1}</span>{' '}
                    {industryStepLabels[stepIndex]}
                  </dt>
                  <dd>{step}</dd>
                </div>
              ))}
            </dl>
          </div>
        ),
      )}
    </>
  )
}

function VideoDialog({ video, onClose }) {
  const dialogRef = useRef(null)
  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    document.body.classList.add('dialog-open')
    return () => {
      dialog.close()
      document.body.classList.remove('dialog-open')
    }
  }, [])
  return (
    <dialog
      ref={dialogRef}
      className="video-dialog"
      aria-label={video.name}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="video-dialog__content">
        <button
          className="video-dialog__close"
          onClick={onClose}
          aria-label="关闭视频"
        >
          <X size={21} />
        </button>
        <video
          src={video.src}
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
        <div className="video-dialog__caption">
          <div>
            <span>
              {video.client} · {video.category}
            </span>
            <h2>{video.name}</h2>
          </div>
          <button onClick={onClose} className="button button--outline">
            返回案例 <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default function App() {
  const [activeVideo, setActiveVideo] = useState(null)
  const [activeCase, setActiveCase] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState(0)
  const activeCaseData = videos[activeCase]
  const CaseIcon = activeCaseData.icon

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.09, rootMargin: '0px 0px -32px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.classList.add('is-visible')
      } else {
        observer.observe(element)
      }
    })
    document.documentElement.classList.add('reveal-ready')
    return () => observer.disconnect()
  }, [])

  const navigateCase = (direction) =>
    setActiveCase(
      (index) => (index + direction + videos.length) % videos.length,
    )

  return (
    <>
      <header className="header">
        <div className="header__inner">
          <Logo />
          <nav
            className={`nav ${menuOpen ? 'nav--open' : ''}`}
            id="main-nav"
            aria-label="主导航"
          >
            <a href="#capabilities" onClick={() => setMenuOpen(false)}>
              产品能力
            </a>
            <a href="#industries" onClick={() => setMenuOpen(false)}>
              行业场景
            </a>
            <a href="#cases" onClick={() => setMenuOpen(false)}>
              客户案例
            </a>
            <a href="#security" onClick={() => setMenuOpen(false)}>
              安全部署
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              关于我们
            </a>
          </nav>
          <div className="header__actions">
            <a href="#contact" className="button button--nav">
              预约场景演示 <ArrowUpRight size={15} />
            </a>
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? '关闭导航' : '展开导航'}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__image" aria-hidden="true">
            <picture>
              <source
                media="(max-width: 800px)"
                type="image/webp"
                srcSet={assetUrl('assets/factory-hero-mobile.webp')}
              />
              <source type="image/webp" srcSet={assetUrl('assets/factory-hero.webp')} />
              <img src={assetUrl('assets/factory-hero.jpg')} alt="" fetchpriority="high" />
            </picture>
            <div className="hero__veil" />
          </div>
          <div className="hero__mesh" aria-hidden="true">
            <svg
              viewBox="0 0 670 620"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              <g stroke="white" strokeOpacity=".12" strokeWidth=".75">
                {Array.from({ length: 15 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${i * 52 - 90} 0 C ${i * 51 + 80} 145 ${i * 53 - 110} 380 ${i * 55 + 120} 620`}
                  />
                ))}
                {Array.from({ length: 14 }, (_, i) => (
                  <path
                    key={`h${i}`}
                    d={`M0 ${i * 48 - 20} C 180 ${i * 51 + 30} 390 ${i * 48 - 55} 670 ${i * 50 + 70}`}
                  />
                ))}
              </g>
              <g fill="#dbff69" opacity=".75">
                {[
                  [98, 130],
                  [295, 218],
                  [426, 94],
                  [511, 356],
                  [181, 439],
                  [376, 508],
                  [555, 191],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="2" />
                ))}
              </g>
            </svg>
          </div>
          <div className="container hero__inner">
            <Reveal className="hero__content">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" /> 企业级 AI 智能体与治理平台
              </div>
              <h1 id="hero-title">
                让 AI 深入
                <span>
                  企业业务现场<span className="hero__period"></span>
                </span>
              </h1>
              <p className="hero__description">
                以私有化平台连接企业知识、业务系统与 AI
                模型。从售前售后、质量分析到供应计划，把智能体接入真实业务流程。
              </p>
              <div className="hero__actions">
                <a href="#contact" className="button button--lime">
                  聊聊业务场景 <ArrowUpRight size={16} />
                </a>
                <a className="hero__watch" href="#cases">
                  <span className="play-mini">
                    <Play size={12} fill="currentColor" />
                  </span>
                  观看客户案例{' '}
                  <span className="hero__watch-count">4 个项目演示</span>
                </a>
              </div>
            </Reveal>
            <Reveal className="hero__card" delay={120}>
              <div className="hero__card-top">
                <div>
                  <a className="hero__card-title" href="#architecture">
                    EnterpriseAI 平台架构 <ArrowUpRight size={16} />
                  </a>
                </div>
                <div className="live-pill">
                  <span /> 私有化部署
                </div>
              </div>
              <div className="hero-diagram">
                <div className="diagram-node diagram-node--top">
                  <span className="diagram-icon diagram-icon--bright">
                    <Database size={18} />
                  </span>
                  <span>
                    <strong>企业知识</strong>
                    <small>有依据 · 可溯源</small>
                  </span>
                  <span className="diagram-status">
                    <i /> 已连接
                  </span>
                </div>
                <div className="diagram-line">
                  <span />
                </div>
                <div className="diagram-agent">
                  <span className="diagram-agent__orb">
                    <Sparkles size={23} />
                  </span>
                  <div>
                    <strong>智能体工作台</strong>
                    <small>理解任务 · 调用能力 · 交付成果</small>
                  </div>
                  <ArrowUpRight size={17} className="diagram-agent__arrow" />
                </div>
                <div className="diagram-branches">
                  <div />
                  <div />
                </div>
                <div className="diagram-ends">
                  <div className="diagram-end">
                    <span className="diagram-icon">
                      <Network size={16} />
                    </span>
                    <div>
                      <strong>业务系统</strong>
                      <small>ERP · PLM · MES</small>
                    </div>
                    <i />
                  </div>
                  <div className="diagram-end">
                    <span className="diagram-icon">
                      <ShieldCheck size={16} />
                    </span>
                    <div>
                      <strong>模型网关</strong>
                      <small>统一治理 · 密钥托管</small>
                    </div>
                    <i />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          <a href="#capabilities" className="hero__scroll">
            <span>向下了解</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="proofbar" aria-label="平台支持">
          <div className="container proofbar__inner">
            <span className="proofbar__label">为企业级落地而设计</span>
            <div className="proofbar__item">
              <Check size={15} /> 企业本地化部署
            </div>
            <div className="proofbar__item">
              <Check size={15} /> 26+ 种资料格式
            </div>
            <div className="proofbar__item">
              <Check size={15} /> 18+ 主流模型服务
            </div>
            <div className="proofbar__item">
              <Check size={15} /> 知识可溯源
            </div>
            <a href="#security" className="proofbar__link">
              查看平台保障 <ArrowRight size={14} />
            </a>
          </div>
        </section>

        <section className="section section--capabilities" id="capabilities">
          <div className="container">
            <div className="section-heading">
              <Reveal className="section-heading__copy">
                <div className="eyebrow">
                  <span className="eyebrow__dot" /> 一套平台，贯通企业 AI
                  落地全链路
                </div>
                <h2>
                  从知识，到<span className="accent">智能</span>，再到业务交付
                </h2>
                <p>
                  让企业知识、智能体、业务工具、模型与治理能力在同一套平台上协同工作。
                </p>
              </Reveal>
            </div>
            <div className="capabilities-grid">
              {products.map((product, index) => {
                const Icon = product.icon
                return (
                  <Reveal
                    as="article"
                    key={product.name}
                    className={`product-card ${index === 0 ? 'product-card--featured' : ''}`}
                    delay={index * 65}
                  >
                    <div className="product-card__head">
                      <Icon
                        size={19}
                        strokeWidth={1.55}
                        className="product-card__icon"
                      />
                    </div>
                    <h3>{product.name}</h3>
                    <p className="product-card__lead">{product.text}</p>
                    <ul>
                      {product.items.map((item) => (
                        <li key={item}>
                          <span className="product-card__bullet" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className="product-card__link"
                      aria-label={`咨询${product.name}`}
                    >
                      <ArrowUpRight size={17} />
                    </a>
                  </Reveal>
                )
              })}
            </div>
            <section
              className="architecture"
              id="architecture"
              aria-labelledby="architecture-title"
            >
              <div className="architecture__header">
                <div>
                  <h3 id="architecture-title">平台总体架构</h3>
                  <p>五大构件、三条治理边界与私有化基础设施。</p>
                </div>
                <a
                  className="button button--outline"
                  href={assetUrl('assets/enterpriseai-architecture.png')}
                  target="_blank"
                  rel="noopener"
                >
                  <Maximize2 size={15} aria-hidden="true" /> 查看原图
                </a>
              </div>
              <a
                className="architecture__image"
                href={assetUrl('assets/enterpriseai-architecture.png')}
                target="_blank"
                rel="noopener"
                aria-label="在新标签页查看完整架构原图"
              >
                <picture>
                  <source type="image/webp" srcSet={assetUrl('assets/enterpriseai-architecture.webp')} />
                  <img
                    src={assetUrl('assets/enterpriseai-architecture.png')}
                    width="1440"
                    height="1000"
                    loading="lazy"
                    decoding="async"
                    alt="EnterpriseAI 阶梯式架构图。从下到上依次是 01 私有化基础设施、02 明鉴模型安全网关、03 企业知识底座、04 能力供给层和 05 智能体中心。右侧的 06 统一治理贯穿各层，底部标明能力出口、模型入口和知识访问三条治理边界。"
                  />
                </picture>
              </a>
              <a className="architecture__deployment" href="#security">
                查看部署与运维详情 <ArrowRight size={15} aria-hidden="true" />
              </a>
            </section>
            <Reveal className="cooperation">
              <h3>两种合作方式</h3>
              <article>
                <h4>标准产品采购</h4>
                <p>
                  私有化交付五大平台能力，支持企业 IT
                  团队或第三方合作伙伴通过开放 API 和 MCP 自主构建智能体。
                </p>
              </article>
              <article>
                <h4>平台与制造场景定制</h4>
                <p>
                  从一项业务任务开始，共同梳理流程、对接业务系统，并在关键环节保留人工复核。
                </p>
              </article>
            </Reveal>
          </div>
        </section>

        <section className="section section--industries" id="industries">
          <div className="container">
            <div className="section-heading section-heading--industries">
              <Reveal className="section-heading__copy">
                <div className="eyebrow eyebrow--muted">
                  <span className="eyebrow__dot" /> 深入制造业关键流程
                </div>
                <h2>
                  沿着<span className="accent">研、产、供、销、服</span>
                  ，从一项真实任务开始
                </h2>
              </Reveal>
              <Reveal as="p" className="industry-section__intro" delay={100}>
                每个场景都建立在同一套企业 AI
                平台上，明确需要哪些资料、调用什么能力、由谁复核，以及最终交付什么。
              </Reveal>
            </div>
            <IndustryScenarios />
          </div>
        </section>

        <section className="cases-section" id="cases">
          <div className="container">
            <div className="cases-heading">
              <Reveal className="cases-heading__copy">
                <div className="eyebrow eyebrow--light">
                  <span className="eyebrow__dot" /> 已落地的企业 AI 实践
                </div>
                <h2>
                  制造现场的<span>客户案例</span>
                </h2>
                <p>
                  四段项目实录，覆盖产品问答、业务问数、品质分析和滚动发货计划。
                </p>
              </Reveal>
            </div>
            <Reveal className="case-stage">
              <div
                className={`case-stage__preview case-stage__preview--${activeCaseData.tone}`}
              >
                <button
                  type="button"
                  className="case-stage__visual"
                  onClick={() => setActiveVideo(activeCaseData)}
                  aria-label={`播放${activeCaseData.name}`}
                >
                  <span className="preview-grid" aria-hidden="true" />
                  <img
                    src={assetUrl(`assets/case-${activeCaseData.id}.jpg`)}
                    alt=""
                    width="960"
                    height="540"
                    loading="lazy"
                  />
                  <span className="case-stage__play" aria-hidden="true">
                    <Play size={20} fill="currentColor" />
                  </span>
                  <span className="case-stage__play-trigger">
                    <CirclePlay size={17} /> 播放项目演示{' '}
                    <span>{activeCaseData.duration}</span>
                  </span>
                </button>
              </div>
              <div className="case-stage__info" aria-live="polite">
                <div className="case-stage__meta">
                  <span>客户案例</span>
                  <span className="case-client-pill">
                    {activeCaseData.client}
                  </span>
                </div>
                <h3>{activeCaseData.title}</h3>
                <p>{activeCaseData.description}</p>
                <div className="case-stage__insight">
                  <span className="case-stage__insight-icon">
                    <CaseIcon size={17} />
                  </span>
                  <span>
                    <small>聚焦业务价值</small>
                    <b>{activeCaseData.category}</b>
                  </span>
                  <span className="case-stage__status">
                    <i /> 企业应用演示
                  </span>
                </div>
                <div className="case-controls">
                  <div className="case-controls__pagination">
                    {videos.map((video, index) => (
                      <button
                        onClick={() => setActiveCase(index)}
                        key={video.id}
                        className={`case-dot ${activeCase === index ? 'case-dot--active' : ''}`}
                        aria-label={`查看${video.name}`}
                        aria-current={activeCase === index ? 'true' : undefined}
                      />
                    ))}
                  </div>
                  <span className="case-controls__index">
                    {String(activeCase + 1).padStart(2, '0')}{' '}
                    <i>/ {String(videos.length).padStart(2, '0')}</i>
                  </span>
                </div>
              </div>
            </Reveal>
            <div className="case-thumbnails">
              {videos.map((video, index) => {
                const Icon = video.icon
                return (
                  <button
                    key={video.id}
                    className={`case-thumb ${activeCase === index ? 'case-thumb--active' : ''}`}
                    onClick={() => setActiveCase(index)}
                    aria-pressed={activeCase === index}
                  >
                    <span
                      className={`case-thumb__icon case-thumb__icon--${video.tone}`}
                    >
                      <Icon size={17} />
                    </span>
                    <span className="case-thumb__text">
                      <span>
                        {video.client} · {video.category.split(' · ')[0]}
                      </span>
                      <strong>{video.name}</strong>
                    </span>
                    <ArrowUpRight size={15} className="case-thumb__arrow" />
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section section--security" id="security">
          <div className="container security-layout">
            <Reveal className="security-copy">
              <div className="eyebrow eyebrow--muted">
                <span className="eyebrow__dot" /> 企业可以真正掌控的 AI
              </div>
              <h2>
                数据在哪里，
                <br />
                <span className="accent">边界</span>就在哪里
              </h2>
              <p>
                将知识、模型、业务工具与管理能力纳入统一架构，让企业在建设 AI
                能力的同时，保有自己的部署选择、访问规则和业务主导权。
              </p>
              <a href="#contact" className="security-link">
                了解私有化方案 <ArrowUpRight size={15} />
              </a>
            </Reveal>
            <div className="security-list">
              {[
                [
                  ShieldCheck,
                  '灵活部署',
                  '企业一体机、专有云 / VPC、离线部署，支持信创环境与国产算力。',
                ],
                [
                  Network,
                  '身份与组织',
                  '支持飞书、钉钉与企业微信组织同步，人员与业务身份有据可循。',
                ],
                [
                  Layers3,
                  '四类精细权限',
                  '对知识、工具、模型和业务数据分别授权，按业务角色管理访问。',
                ],
                [
                  FileCheck2,
                  '全链路审计',
                  '记录知识检索、工具调用、模型使用与管理操作，便于审查与运营。',
                ],
              ].map(([Icon, title, copy], i) => (
                <Reveal
                  as="article"
                  className="security-item"
                  delay={i * 70}
                  key={title}
                >
                  <span className="security-item__icon">
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                  <Check size={16} className="security-item__check" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="container cta-band__inner">
            <Reveal className="cta-band__copy">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" /> 场景演示
              </div>
              <h2>
                让一次真实任务，
                <br />
                成为 AI 落地的第一步
              </h2>
              <p>
                带上一份资料、一个流程或一道实际难题。与我们一起看，AI
                能为你的业务多做哪一步。
              </p>
            </Reveal>
            <Reveal className="cta-band__actions" delay={110}>
              <a className="button button--lime" href="#contact">
                预约场景演示 <ArrowUpRight size={16} />
              </a>
              <a href={`mailto:${businessEmail}`} className="cta-band__email">
                <Mail size={15} /> {businessEmail}
              </a>
              <span className="cta-band__response">
                <Clock3 size={13} /> 工作日内联系沟通
              </span>
            </Reveal>
            <div className="cta-band__decor" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </section>

        <section className="section section--faq" id="about">
          <div className="container faq-layout">
            <Reveal className="faq-intro">
              <div className="eyebrow eyebrow--muted">
                <span className="eyebrow__dot" /> 关于 EnterpriseAI 爱助手
              </div>
              <h2>
                把企业 AI，
                <br />
                从想法带到<span className="accent">工作现场</span>
              </h2>
              <p>
                杭州爱助手信息技术有限公司，专注企业级 AI
                平台与行业落地。与企业和合作伙伴共同构建可信、可控、可持续的智能体应用。
              </p>
              <a href={`mailto:${businessEmail}`} className="faq-contact">
                <Mail size={16} />
                联系商务团队 <ArrowUpRight size={15} />
              </a>
            </Reveal>
            <div className="faq-content">
              <div className="faq-title">
                <h3>常见问题</h3>
                <span>关于产品与合作</span>
              </div>
              {faqs.map(([question, answer], index) => (
                <article
                  key={question}
                  className={`faq-item ${faqOpen === index ? 'faq-item--open' : ''}`}
                >
                  <button
                    onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}
                    aria-expanded={faqOpen === index}
                  >
                    <span className="faq-item__num">0{index + 1}</span>
                    <span className="faq-item__question">{question}</span>
                    <ChevronDown size={18} />
                  </button>
                  <div
                    className="faq-item__answer"
                    aria-hidden={faqOpen !== index}
                  >
                    <p>{answer}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <Reveal className="contact-intro">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" /> 下一步，从聊聊业务开始
              </div>
              <h2>
                把你的业务问题，
                <br />
                <span>带来一起看</span>
              </h2>
              <p>
                告诉我们你的实际场景和部署需求。团队会与你一起梳理可落地的第一步。
              </p>
              <div className="contact-detail">
                <span className="contact-detail__icon">
                  <Mail size={16} />
                </span>
                <span>
                  <small>商务联系邮箱</small>
                  <a href={`mailto:${businessEmail}`}>
                    {businessEmail} <ArrowUpRight size={13} />
                  </a>
                </span>
              </div>
              <div className="contact-detail">
                <span className="contact-detail__icon">
                  <Globe2 size={16} />
                </span>
                <span>
                  <small>公司地址</small>
                  <span>
                    杭州市文一西路 767 号<br />
                    西溪国际商务中心 A 幢 301 室
                  </span>
                </span>
              </div>
              <div className="contact-private">
                <ShieldCheck size={15} /> 你提供的业务信息，仅用于演示沟通。
              </div>
            </Reveal>
            <Reveal className="contact-form-wrap" delay={100}>
              <BookingForm businessEmail={businessEmail} />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <Logo inverted />
              <p>让 AI 真正进入企业工作流程。</p>
            </div>
            <div className="footer__links">
              <div>
                <span>了解平台</span>
                <a href="#capabilities">产品能力</a>
                <a href="#industries">行业场景</a>
                <a href="#security">安全部署</a>
              </div>
              <div>
                <span>了解我们</span>
                <a href="#cases">客户案例</a>
                <a href="#about">关于爱助手</a>
                <a href="#contact">联系商务</a>
              </div>
              <div>
                <span>公司</span>
                <a href={`mailto:${businessEmail}`}>
                  商务邮箱 <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://beian.miit.gov.cn/"
                  target="_blank"
                  rel="noreferrer"
                >
                  浙 ICP 备 2023025239 号
                </a>
              </div>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© 2026 杭州爱助手信息技术有限公司</span>
            <span>ENTERPRISEAI · ENTERPRISE INTELLIGENCE</span>
            <a href="#home">
              返回顶部 <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </footer>
      {activeVideo && (
        <VideoDialog video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </>
  )
}
