export const CUSTOMER_CONSTANTS = Object.freeze({
  DEFAULT_SORT_FIELD: 'name',
  DEFAULT_SORT_ORDER: 'asc',
})

export const CUSTOMER_QUERY_KEYS = Object.freeze({
  ALL: Object.freeze(['customers']),
  DETAIL: (id) => ['customers', id],
})
