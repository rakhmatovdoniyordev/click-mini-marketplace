import CartItem from "./CartItem"

function CartList({ items, onRemove }) {
    // kelayotgan ma'lumotni teskari tartibda chiqarish. Chunki ma'lumot qo'shilsa oxiridan qo'shiladi
    const sortedItems = [...items].reverse()


  return (
    <div className="cart-list">
      {/* Cardga qo'shilgan ma'lumotni localstoragedan olib chiqarish */}
      {sortedItems.map((item) => (
        <CartItem key={item.id} item={item} onRemove={onRemove} />
      ))}
    </div>
  )
}

export default CartList
