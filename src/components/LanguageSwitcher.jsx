import React from 'react'
import i18n from '../i18n'

export default function LanguageSwitcher() {
  const langs = ['pt','en','es']
  const current = i18n.language || 'en'
  return (
    <div>
      {langs.map(code => (
        <button key={code} onClick={() => i18n.changeLanguage(code)} aria-current={current.startsWith(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
