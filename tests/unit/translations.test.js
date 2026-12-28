import { describe, expect, it } from 'vitest'

const files = import.meta.glob('/src/infrastructure/i18n/resources/*/*.json', {
  eager: true,
  import: 'default',
})

/** "health.drift.ok {{limit}}": the key with its placeholders. */
function shape(node, prefix = '') {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'object'
      ? shape(value, `${prefix}${key}.`)
      : [[prefix + key, ...(value.match(/{{\w+}}/g) ?? []).sort()].join(' ')],
  )
}

describe.each(['common', 'customers', 'applications'])('%s translations', (namespace) => {
  const load = (language) => files[`/src/infrastructure/i18n/resources/${language}/${namespace}.json`]

  it.each(['fr', 'de'])('%s has the same keys and placeholders as English', (language) => {
    expect(shape(load(language)).sort()).toEqual(shape(load('en')).sort())
  })
})
