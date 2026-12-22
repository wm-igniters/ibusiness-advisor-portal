import { useId, useRef, useState } from 'react'
import styles from './Tabs.module.css'

/** @param {{ label: string, tabs: { id: string, label: string, content: React.ReactNode }[] }} props */
export function Tabs({ label, tabs }) {
  const baseId = useId()
  const listRef = useRef(null)
  const [activeId, setActiveId] = useState(tabs[0].id)
  const active = tabs.find((tab) => tab.id === activeId)

  const handleKeyDown = (event) => {
    const current = tabs.indexOf(active)
    const target = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]
    if (target === undefined) return
    event.preventDefault()
    setActiveId(tabs[target].id)
    listRef.current.children[target].focus()
  }

  return (
    <>
      <div className={styles.list} role="tablist" aria-label={label} ref={listRef} onKeyDown={handleKeyDown}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`${baseId}-${tab.id}`}
            aria-selected={tab.id === activeId}
            aria-controls={`${baseId}-panel`}
            tabIndex={tab.id === activeId ? 0 : -1}
            className={styles.tab}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-${activeId}`}>
        {active.content}
      </div>
    </>
  )
}
