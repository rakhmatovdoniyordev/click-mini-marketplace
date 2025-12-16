/* Card Itemlari */
function CartItem({ item, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />
      <div>
        <h4>{item.title}</h4>
        <p>
          ${item.price} x {item.quantity}
        </p>
      </div>
      {/* Bosilgan ma'lumotni o'chirish uchun tugma(localStorage dan o'chirib tashlaydi) */}
      <button onClick={() => onRemove(item.id)}>Remove 🗑️</button>
    </div>
  )
}

export default CartItem
