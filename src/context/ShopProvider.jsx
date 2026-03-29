import { useCallback, useMemo, useState } from 'react'
import { ShopContext } from './shopContext'

export function ShopProvider({ children }) {
  const [toast, setToast] = useState(null)
  const [bottleBounceId, setBottleBounceId] = useState(null)

  const addToCart = useCallback((item) => {
    setToast({ id: Date.now(), name: item.name })
    setBottleBounceId(item.id)
    window.setTimeout(() => setBottleBounceId(null), 600)
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])

  const value = useMemo(
    () => ({ addToCart, toast, dismissToast, bottleBounceId }),
    [addToCart, toast, dismissToast, bottleBounceId]
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
