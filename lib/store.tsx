"use client"

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react"

export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  color: string
  size: string
  image: string
  customImage?: string
}

export type WishlistItem = {
  id: string
  name: string
  price: number
  image: string
}

export type OrderStatus = "received" | "processing" | "printed" | "shipped" | "delivered"
export const ORDER_STEPS: OrderStatus[] = ["received", "processing", "printed", "shipped", "delivered"]

export type Order = {
  id: string
  createdAt: string
  items: CartItem[]
  subtotal: number
  discount: number
  total: number
  paymentMethod: "cod" | "bank"
  shipping: {
    fullName: string
    email: string
    phone: string
    address: string
    city: string
    district: string
    postalCode: string
  }
  status: OrderStatus
  note?: string
}

type State = {
  cart: CartItem[]
  wishlist: WishlistItem[]
  orders: Order[]
  userName: string | null
}

type Action =
  | { type: "ADD_TO_CART"; item: Omit<CartItem, "quantity">; qty: number }
  | { type: "UPDATE_QTY"; key: string; qty: number }
  | { type: "REMOVE"; key: string }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_WISH"; item: WishlistItem }
  | { type: "ADD_ORDER"; order: Order }
  | { type: "SET_STATUS"; id: string; status: OrderStatus }
  | { type: "LOGIN"; name: string }
  | { type: "LOGOUT" }
  | { type: "HYDRATE"; state: State }

export function cartKey(item: Pick<CartItem, "id" | "color" | "size">) {
  return `${item.id}::${item.color}::${item.size}`
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE": return action.state
    case "ADD_TO_CART": {
      const key = cartKey(action.item)
      const existing = state.cart.find((c) => cartKey(c) === key)
      const cart = existing
        ? state.cart.map((c) => cartKey(c) === key ? { ...c, quantity: c.quantity + action.qty } : c)
        : [...state.cart, { ...action.item, quantity: action.qty }]
      return { ...state, cart }
    }
    case "UPDATE_QTY": {
      const cart = state.cart
        .map((c) => cartKey(c) === action.key ? { ...c, quantity: Math.max(1, action.qty) } : c)
      return { ...state, cart }
    }
    case "REMOVE":
      return { ...state, cart: state.cart.filter((c) => cartKey(c) !== action.key) }
    case "CLEAR_CART":
      return { ...state, cart: [] }
    case "TOGGLE_WISH": {
      const exists = state.wishlist.some((w) => w.id === action.item.id)
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter((w) => w.id !== action.item.id)
          : [...state.wishlist, action.item],
      }
    }
    case "ADD_ORDER":
      return { ...state, orders: [action.order, ...state.orders] }
    case "SET_STATUS":
      return {
        ...state,
        orders: state.orders.map((o) => o.id === action.id ? { ...o, status: action.status } : o),
      }
    case "LOGIN": return { ...state, userName: action.name }
    case "LOGOUT": return { ...state, userName: null }
    default: return state
  }
}

const init: State = { cart: [], wishlist: [], orders: [], userName: null }

type Ctx = {
  cart: CartItem[]
  wishlist: WishlistItem[]
  orders: Order[]
  userName: string | null
  isLoggedIn: boolean
  cartCount: number
  cartTotal: number
  wishlistCount: number
  addToCart: (item: Omit<CartItem, "quantity">, qty?: number) => void
  updateQty: (key: string, qty: number) => void
  removeFromCart: (key: string) => void
  clearCart: () => void
  toggleWishlist: (item: WishlistItem) => void
  isWishlisted: (id: string) => boolean
  addOrder: (order: Omit<Order, "id" | "createdAt">) => string
  login: (name: string) => void
  logout: () => void
}

const StoreCtx = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, init)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cc_store")
      if (saved) dispatch({ type: "HYDRATE", state: JSON.parse(saved) })
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem("cc_store", JSON.stringify(state))
  }, [state, hydrated])

  const ctx = useMemo<Ctx>(() => ({
    ...state,
    isLoggedIn: Boolean(state.userName),
    cartCount: state.cart.reduce((s, i) => s + i.quantity, 0),
    cartTotal: state.cart.reduce((s, i) => s + i.price * i.quantity, 0),
    wishlistCount: state.wishlist.length,
    addToCart: (item, qty = 1) => dispatch({ type: "ADD_TO_CART", item, qty }),
    updateQty: (key, qty) => dispatch({ type: "UPDATE_QTY", key, qty }),
    removeFromCart: (key) => dispatch({ type: "REMOVE", key }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
    toggleWishlist: (item) => dispatch({ type: "TOGGLE_WISH", item }),
    isWishlisted: (id) => state.wishlist.some((w) => w.id === id),
    addOrder: (order) => {
      const id = `CC-${Date.now().toString(36).toUpperCase()}`
      dispatch({ type: "ADD_ORDER", order: { ...order, id, createdAt: new Date().toISOString() } })
      return id
    },
    login: (name) => dispatch({ type: "LOGIN", name }),
    logout: () => dispatch({ type: "LOGOUT" }),
  }), [state])

  return <StoreCtx.Provider value={ctx}>{children}</StoreCtx.Provider>
}

export function useStore() {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error("useStore must be inside StoreProvider")
  return ctx
}
