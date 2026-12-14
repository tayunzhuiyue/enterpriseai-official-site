import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronDown,
  Clock3,
  Factory,
  ShieldCheck,
} from 'lucide-react'

const interests = [
  {
    name: '标准产品平台',
    description: '了解智能体、知识底座与模型网关',
    icon: BrainCircuit,
  },
  {
    name: '制造场景定制',
    description: '从质量分析、业务问数或供应计划开始',
    icon: Factory,
  },
  {
    name: '私有化部署',
    description: '沟通内网、专有云或算力适配',
    icon: ShieldCheck,
  },
]

export default function BookingForm({ businessEmail }) {
  const [step, setStep] = useState(1)
  const [mailOpened, setMailOpened] = useState(false)
  const heading = useRef(null)
  const moveFocus = useRef(false)

  useEffect(() => {
    if (moveFocus.current) {
      heading.current.focus({ preventScroll: true })
      moveFocus.current = false
    }
  }, [step])

  function changeStep(next) {
    moveFocus.current = true
    setStep(next)
    setMailOpened(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (step === 1) {
      changeStep(2)
      return
    }

    const fields = new FormData(event.currentTarget)
    const subject = encodeURIComponent(
      `EnterpriseAI 官网演示预约 · ${fields.get('company')}`,
    )
    const body = encodeURIComponent(
      [
        `称呼：${fields.get('name')}`,
        `公司：${fields.get('company')}`,
        `联系方式：${fields.get('contact')}`,
        `工作邮箱：${fields.get('email') || '未填写'}`,
        `合作关注：${fields.get('interest')}`,
        `业务任务：${fields.get('message') || '未填写'}`,
      ].join('\n'),
    )
    setMailOpened(true)
    window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      aria-labelledby="booking-title"
    >
      <div className="contact-form__heading">
        <h3 id="booking-title">预约场景演示</h3>
        <span className="contact-form__time">
          <Clock3 size={15} aria-hidden="true" /> 约 30 分钟
        </span>
      </div>
      <div className="contact-form__progress">
        <span>步骤 {step} / 2</span>
        <span className="contact-form__track" aria-hidden="true">
          <i />
          <i data-complete={step === 2} />
        </span>
      </div>
      <h4 className="contact-form__question" ref={heading} tabIndex={-1}>
        {step === 1 ? '你想先聊哪一类需求？' : '我们怎么联系你？'}
      </h4>
      <fieldset
        className="interest-options"
        hidden={step !== 1}
        aria-label="关注方向"
      >
        {interests.map(({ name, description, icon: Icon }, index) => (
          <label key={name}>
            <input
              type="radio"
              name="interest"
              value={name}
              defaultChecked={index === 0}
            />
            <span className="interest-options__card">
              <span className="interest-options__icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span>
                <strong>{name}</strong>
                <small>{description}</small>
              </span>
              <span className="interest-options__indicator">
                <Check size={13} aria-hidden="true" />
              </span>
            </span>
          </label>
        ))}
      </fieldset>
      <fieldset
        className="contact-form__fields"
        hidden={step !== 2}
        disabled={step !== 2}
        aria-label="联系方式"
      >
        <div className="contact-form__row">
          <label>
            您的称呼
            <input
              name="name"
              placeholder="例如：王经理"
              autoComplete="name"
              required
            />
          </label>
          <label>
            公司名称
            <input
              name="company"
              placeholder="填写公司全称或简称"
              autoComplete="organization"
              required
            />
          </label>
        </div>
        <label>
          电话或微信
          <input name="contact" placeholder="填写你常用的联系方式" required />
        </label>
        <details className="contact-form__details">
          <summary>
            <span>
              补充工作邮箱与业务场景 <small>选填</small>
            </span>
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <label>
            工作邮箱
            <input
              type="email"
              name="email"
              placeholder="name@company.com"
              autoComplete="email"
              onInvalid={(event) => {
                event.currentTarget.closest('details').open = true
              }}
            />
          </label>
          <label>
            想探讨的业务场景
            <textarea
              name="message"
              rows="3"
              placeholder="例如：生产数据问数、质量分析、供应计划……"
            />
          </label>
        </details>
      </fieldset>
      <div className="contact-form__actions">
        {step === 2 && (
          <button
            className="button button--outline"
            type="button"
            onClick={() => changeStep(1)}
          >
            <ArrowLeft size={15} aria-hidden="true" /> 上一步
          </button>
        )}
        <button
          className="button button--lime contact-form__submit"
          type="submit"
        >
          {step === 1 ? (
            <>
              下一步 <ArrowRight size={17} aria-hidden="true" />
            </>
          ) : (
            <>
              生成预约邮件 <ArrowUpRight size={17} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      {step === 2 && (
        <p className="contact-form__foot" role="status">
          {mailOpened ? (
            <>
              请在邮件应用中确认并发送。如未打开，可直接联系{' '}
              <a href={`mailto:${businessEmail}`}>{businessEmail}</a>。
            </>
          ) : (
            '在邮件应用中核对内容后发送。'
          )}
        </p>
      )}
    </form>
  )
}
