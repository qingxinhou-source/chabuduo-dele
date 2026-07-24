/**
 * localStorage 统一管理
 * 命名空间化，避免键名冲突，选择性清理
 */

const PREFIX = 'cbddl_'

const NAMESPACES = {
  pet: ['visible', 'index', 'position', 'state'],
  compliance: ['indicator_closed'],
  merit: ['total', 'level', 'diary'],
  salary: ['monthly', 'records'],
  defense: ['config'],
  balance: ['history'],
  unlock: ['unlocked']
}

export function getKey(namespace, key) {
  return PREFIX + namespace + '_' + key
}

export function getValue(namespace, key) {
  try {
    return localStorage.getItem(getKey(namespace, key))
  } catch {
    return null
  }
}

export function setValue(namespace, key, value) {
  try {
    localStorage.setItem(getKey(namespace, key), value)
  } catch {
    // storage full or disabled
  }
}

export function removeValue(namespace, key) {
  try {
    localStorage.removeItem(getKey(namespace, key))
  } catch {
    // ignore
  }
}

/**
 * 选择性清理：只清理指定命名空间的数据
 * 默认保留 unlock（登录状态）和 compliance（合规提示）
 */
export function clearSelective(keepNamespaces = ['unlock', 'compliance']) {
  const keysToRemove = []

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (!key || !key.startsWith(PREFIX)) continue

    const shouldKeep = keepNamespaces.some(ns => key.startsWith(PREFIX + ns + '_'))
    if (!shouldKeep) {
      keysToRemove.push(key)
    }
  }

  keysToRemove.forEach(key => {
    try { localStorage.removeItem(key) } catch {}
  })

  // 清理 sessionStorage
  try { sessionStorage.clear() } catch {}

  // 清理 IndexedDB
  if ('indexedDB' in window) {
    indexedDB.databases().then(databases => {
      databases.forEach(db => {
        indexedDB.deleteDatabase(db.name)
      })
    }).catch(() => {})
  }
}

/**
 * 完全清理（保留所有）
 */
export function clearAll() {
  try { localStorage.clear() } catch {}
  try { sessionStorage.clear() } catch {}
  if ('indexedDB' in window) {
    indexedDB.databases().then(databases => {
      databases.forEach(db => indexedDB.deleteDatabase(db.name))
    }).catch(() => {})
  }
}

// 兼容旧代码：迁移旧键名到新命名空间
export function migrateOldKeys() {
  const migrations = [
    { old: 'compliance_indicator_closed', ns: 'compliance', key: 'indicator_closed' },
    { old: 'cbdl_pet_visible', ns: 'pet', key: 'visible' },
    { old: 'cbdl_pet_index', ns: 'pet', key: 'index' },
    { old: 'cbdl_pet_position', ns: 'pet', key: 'position' },
  ]

  migrations.forEach(({ old, ns, key }) => {
    const val = localStorage.getItem(old)
    if (val !== null && getValue(ns, key) === null) {
      setValue(ns, key, val)
      localStorage.removeItem(old)
    }
  })
}

// 兼容旧的全局暴露
window.CbddlStorage = { getKey, getValue, setValue, removeValue, clearSelective, clearAll }
