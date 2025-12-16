// API dan mahsulotlarni olib kelish va ularni sahifada ko'rsatish uchun
async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products")
    const products = await response.json()
    displayProducts(products)
  } catch (error) {
    console.error("Error fetching products:", error)
  }
}

/* Yangi mahsulotlarni yaratib sahifaga qo'shish */
function displayProducts(products) {
  const productsContainer = document.getElementById("products")
  productsContainer.innerHTML = '<h2 class="products-title">Products</h2><div class="products-grid"></div>'

  const productsGrid = productsContainer.querySelector(".products-grid")

  products.forEach((product) => {
    const card = document.createElement("div") // div elementini yaratish
    card.className = "product-card" // div ga class qo'shish
    card.dataset.productId = product.id // Mahsulot ID sini saqlash
    card.dataset.product = JSON.stringify(product)  // YANGI: Product ni saqlash

    // Card inner wrapper
    const cardInner = document.createElement("div")
    cardInner.className = "product-card-inner"

    // Image container qismi
    const imageContainer = document.createElement("div")
    imageContainer.className = "product-image-container"

    const img = document.createElement("img")
    img.src = product.image
    img.alt = product.title
    img.className = "product-image"

    // Category badge
    const categoryBadge = document.createElement("span")
    categoryBadge.className = "category-badge"
    categoryBadge.textContent = product.category

    imageContainer.appendChild(img)
    imageContainer.appendChild(categoryBadge)

    // Content section
    const content = document.createElement("div")
    content.className = "product-content"

    const title = document.createElement("h3")
    title.className = "product-title"
    title.textContent = product.title

    // Rating section
    const ratingContainer = document.createElement("div")
    ratingContainer.className = "product-rating"

    const stars = createStars(product.rating.rate)
    const ratingText = document.createElement("span")
    ratingText.className = "rating-text"
    ratingText.textContent = `${product.rating.rate} (${product.rating.count})`

    ratingContainer.appendChild(stars)
    ratingContainer.appendChild(ratingText)

    // Price va button container
    const footer = document.createElement("div")
    footer.className = "product-footer"

    const price = document.createElement("p")
    price.className = "product-price"
    price.textContent = `$${product.price}`

    const buttonContainer = document.createElement("div")
    buttonContainer.className = "button-container"

    footer.appendChild(price) // Foyda narxni qo'shish
    footer.appendChild(buttonContainer) // Tugma konteynerini qo'shish

    // Tugmani dastlabki holatda yaratish
    updateButton(product.id, buttonContainer, product)

    // Cardni yakuniy yig'ish
    content.appendChild(title)
    content.appendChild(ratingContainer)
    content.appendChild(footer)

    cardInner.appendChild(imageContainer)
    cardInner.appendChild(content)
    card.appendChild(cardInner)

    productsGrid.appendChild(card)
  })

  // CartUpdated eventiga listener qo'shish – barcha tugmalarni yangilash uchun
  window.addEventListener('cartUpdated', updateAllButtons)
}

// Tugma holatini yangilash funksiyasi (har bir mahsulot uchun)
function updateButton(productId, buttonContainer, product) {
  buttonContainer.innerHTML = ''  // Eski tugmani tozalash

  const cart = JSON.parse(localStorage.getItem("cart")) || [] //cart ni localstoragedan olish
  const item = cart.find(i => i.id === productId) // Mahsulot cartda bor yo'qligini tekshirish
  const quantity = item ? item.quantity : 0 // Mahsulot miqdori agar yo'q bo'lsa 0

  if (quantity > 0) {
    // Quantity(Miqdor) boshqaruv tugmalari
    const controls = document.createElement("div")
    controls.className = "quantity-controls"

    // Minus(-) tugmasini yaratish va unga event qo'shish
    const minusBtn = document.createElement("button")
    minusBtn.className = "quantity-btn minus"
    minusBtn.textContent = "-"
    minusBtn.addEventListener("click", (e) => {
      decreaseQuantity(productId)
      createRipple(e, minusBtn)
    })

    // Quantity(miqdor)ni ko'rsatish
    const quantitySpan = document.createElement("span")
    quantitySpan.className = "quantity"
    quantitySpan.textContent = quantity

    // Plus(+) tugmasini yaratish va unga event qo'shish
    const plusBtn = document.createElement("button")
    plusBtn.className = "quantity-btn plus"
    plusBtn.textContent = "+"
    plusBtn.addEventListener("click", (e) => {
      increaseQuantity(productId, product)
      createRipple(e, plusBtn)
    })

    // Tugmalarni controls konteyneriga qo'shish
    controls.appendChild(minusBtn)
    controls.appendChild(quantitySpan)
    controls.appendChild(plusBtn)

    // Controls konteynerini tugma konteyneriga qo'shish
    buttonContainer.appendChild(controls)
  } else {
    // Add to Cart tugmasini yaratish va unga event qo'shish
    const button = document.createElement("button")
    button.className = "add-to-cart-btn"
    button.innerHTML = '<span class="btn-text">Add to Cart 📦</span>'
    button.addEventListener("click", (e) => {
      addToCart(product)
      createRipple(e, button)
      updateButton(productId, buttonContainer, product)  // Darhol yangilash
    })

    buttonContainer.appendChild(button)
  }
}

// Barcha tugmalarni yangilash (cartUpdated da)
function updateAllButtons() {
  const cards = document.querySelectorAll('.product-card')
  cards.forEach(card => {
    const productId = parseInt(card.dataset.productId)
    const product = JSON.parse(card.dataset.product)  // YANGI: Saqlangan product ni o'qish
    const buttonContainer = card.querySelector('.button-container')
    updateButton(productId, buttonContainer, product)  // YANGI: product o'tkazish
  })
}

// Quantity(miqdor)ni kamaytirish
function decreaseQuantity(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [] //cart ni localstoragedan olish
  const item = cart.find(i => i.id === productId) // Mahsulot cartda bor yo'qligini tekshirish
  // Agar mahsulot topilsa, miqdorini kamaytirish
  if (item) {
    item.quantity -= 1
    // Agar miqdor 0 yoki undan kam bo'lsa, mahsulotni cartdan o'chirish
    if (item.quantity <= 0) {
      // Mahsulotni cartdan o'chirish
      cart = cart.filter(i => i.id !== productId)
    }
    localStorage.setItem("cart", JSON.stringify(cart)) // Yangilangan cartni localstoragega saqlash
    window.dispatchEvent(new Event("cartUpdated")) // cartUpdated eventini chaqirish
  }
}

// Quantity(miqdor)ni oshirish
function increaseQuantity(productId, product) {
  addToCart(product)  // Oddiy addToCart ishlatamiz, chunki u quantity ++ qiladi
}

// Yulduzcha reytingini yaratish funksiyasi
function createStars(rating) {
  const starsContainer = document.createElement("div")
  starsContainer.className = "stars"

  const fullStars = Math.floor(rating) // To'liq yulduzlar soni
  const hasHalfStar = rating % 1 >= 0.5 // Yarim yulduz bor-yo'qligini tekshirish
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0) // Bo'sh yulduzlar soni

  // To'liq yulduzlar
  for (let i = 0; i < fullStars; i++) {
    const star = document.createElement("span")
    star.className = "star star-full"
    star.innerHTML = "★"
    starsContainer.appendChild(star)
  }

  // Yarim yulduz
  if (hasHalfStar) {
    const star = document.createElement("span")
    star.className = "star star-half"
    star.innerHTML = "★"
    starsContainer.appendChild(star)
  }

  // Bo'sh yulduzlar
  for (let i = 0; i < emptyStars; i++) {
    const star = document.createElement("span")
    star.className = "star star-empty"
    star.innerHTML = "★"
    starsContainer.appendChild(star)
  }

  return starsContainer
}


// Ripple effektini yaratish funksiyasi
function createRipple(event, button) {
  const ripple = document.createElement("span")
  ripple.className = "ripple"

  const rect = button.getBoundingClientRect() // Button o'lchamini olish
  const size = Math.max(rect.width, rect.height) // Ripple o'lchamini aniqlash
  const x = event.clientX - rect.left - size / 2 // Ripple pozitsiyasini hisoblash
  const y = event.clientY - rect.top - size / 2 // Ripple pozitsiyasini hisoblash

  ripple.style.width = ripple.style.height = `${size}px` // Ripple o'lchami
  ripple.style.left = `${x}px` // Ripple pozitsiyasi
  ripple.style.top = `${y}px` // Ripple pozitsiyasi

  button.appendChild(ripple)

  // Ripple ni 600ms keyin o'chirish
  setTimeout(() => {
    ripple.remove()
  }, 600)
}


// Mahsulotni cartga qo'shish funksiyasi
function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [] // cart ni localstoragedan olish
  const existingItem = cart.find((item) => item.id === product.id) // Mahsulot cartda bor yo'qligini tekshirish

  // Agar mahsulot allaqachon cartda bo'lsa, miqdorini oshirish, aks holda yangi mahsulot qo'shish
  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, quantity: 1 })
  }

  localStorage.setItem("cart", JSON.stringify(cart)) // Yangilangan cartni localstoragega saqlash
  window.dispatchEvent(new Event("cartUpdated")) // cartUpdated eventini chaqirish
}

fetchProducts() // Mahsulotlarni olib kelish va ko'rsatish
