import { useState, useEffect } from "react"
import CartList from "./CartList"

function Cart() {
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    // Mountda yuklash
    const storedCart = JSON.parse(localStorage.getItem("cart")) || []
    setCartItems(storedCart)

    // Event listener: localStorage o'zgarganda yangilash uchun
    const handleCartUpdate = () => {
      const updatedCart = JSON.parse(localStorage.getItem("cart")) || []
      setCartItems(updatedCart)
    }

    // Custom event (bitta tab uchun)
    window.addEventListener("cartUpdated", handleCartUpdate)

    // Storage event (boshqa tablar uchun)
    window.addEventListener("storage", (event) => {
      if (event.key === "cart") {
        handleCartUpdate()
      }
    })

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate)
      window.removeEventListener("storage", handleCartUpdate)
    }
  }, [])
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems))
  }, [cartItems]) // carItems o'zgarganda saqlash uchun

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id)
    setCartItems(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart)) // localStorage ni yangilash uchun (useEffect ga tayanmasdan)
    window.dispatchEvent(new Event("cartUpdated")) // Eventi dispatch qilish uchun
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)

  return (
    <div>
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <div className="cart-empty">
            <p>Your cart is empty</p>
            <img src="https://blogzine.webestica.com/assets/images/icon/empty-cart.svg" alt="" />
        </div>
      ) : (
        <>
            {/* Props orqali ma'lumotlarni CartList componentiga yuborish */}
          <CartList items={cartItems} onRemove={removeFromCart} />
          <div className="total">Total: ${total}</div>
        </>
      )}
    </div>
  )
}

export default Cart
