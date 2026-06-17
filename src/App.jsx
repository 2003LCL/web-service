import Cursor from './components/Cursor.jsx'
import ServicePage from './pages/ServicePage.jsx'
import CaseShowcase from './pages/CaseShowcase.jsx'
import { CASES } from './data.js'

const search = typeof window !== 'undefined' ? window.location.search : ''
// 默认首页即接单页；?cases / ?case= 看案例
const IS_CASES = /[?&]cases?\b/.test(search) || /[?&]case=/.test(search)

const caseMatch = search.match(/[?&]case=([\w-]+)/)
const activeCase = caseMatch ? CASES.find((c) => c.id === caseMatch[1]) : null
const CASE_CURSOR = { coffee: 'none', photo: 'crosshair', resume: 'ring' }

if (typeof document !== 'undefined') {
  document.title = IS_CASES
    ? '案例展示 — 光感网页定制'
    : '光感网页定制 — 商家展示 / 个人主页 / 在线简历'
}

export default function App() {
  if (IS_CASES) {
    const variant = activeCase ? CASE_CURSOR[activeCase.id] ?? 'dot' : 'dot'
    return (
      <>
        <Cursor
          variant={variant}
          accent={activeCase?.accent}
          accentRgb={activeCase?.accentRgb}
        />
        <CaseShowcase />
      </>
    )
  }

  return (
    <>
      <Cursor />
      <ServicePage />
    </>
  )
}
