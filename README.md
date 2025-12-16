## Test topshirig'i ma'lumotlari (PDF ga asosan)
- **Ism**: Rakhmatov Doniyor Turg'un o'g'li
- **Vazifa qancha vaqt oldi**: 11 soat
- **Qiyin bo‘lgan joylar**: Vanilla Js da ishlamaganim uchun Vanilla JS va React o'rtasidagi ma'lumot almashinuvi (localStorage orqali) biroz qiyinchilik tug'dirdi. Ammo tanishlarim va AI orqali so'rab o'rganib bajardim.

- **Interfeys skrinshotlari**:
  - Desktop versiya: ![Desktop Screenshot](screenshots/desktop.jpeg)
  - Mobil versiya: ![Mobile Screenshot](screenshots/mobile.jpg)
  - Mobil versiya 2: ![Mobile Screenshot](screenshots/mobile2.jpg)
  - Savat bo'limi: ![Cart Screenshot](screenshots/cart.jpg)

# Mini Marketplace

Bu loyiha Click kompaniyasining Frontend Intern test topshirig'i sifatida yaratilgan. Kichik SPA-ilova bo'lib, foydalanuvchilar mahsulotlar ro'yxatini ko'rish, savatga qo'shish va savatdan o'chirish imkoniyatiga ega.

## Loyiha tavsifi
- **Mahsulotlar bo'limi**: Vanilla JS orqali FakeStore API'dan mahsulotlar yuklanadi va ko'rsatiladi (foto, nomi, narxi, "Add to Cart" tugmasi).
- **Savat bo'limi**: React orqali amalga oshirilgan – mahsulot qo'shish/o'chirish, sonini ko'rsatish va umumiy summani hisoblash. Ma'lumotlar localStorage'da saqlanadi.
- **Texnologiyalar**: HTML, CSS (normalize.css bilan), Vanilla JS (ma'lumotlar yuklash uchun), React (savat uchun).
- **Responsive dizayn**: Desktopda ikki ustun, mobilda vertikal joylashuv. Tugmalar uchun hover/active holatlar qo'shilgan, Flex/Grid ishlatilgan.

## O'rnatish va ishga tushirish
1. Repositoryni clone qiling: `git clone https://github.com/sizning-username/mini-marketplace.git`
2. Papkaga o'ting: `cd mini-marketplace`
3. Agar React qismi uchun npm ishlatilgan bo'lsa: `npm install` (yoki yarn install)
4. Loyihani ishga tushiring: Brauzerda `index.html` ni oching (yoki Vite/CRA orqali `npm run dev`).

## Ishlatilgan API
- Mahsulotlar: [FakeStore API](https://fakestoreapi.com/products)


- **Demo havolasi**: [Agar GitHub Pages orqali deploy qilgan bo'lsangiz: https://sizning-username.github.io/mini-marketplace] (agar bo'lmasa, "Demo mavjud emas" deb yozing).

## Qiyinliklar va yechimlar
[Bu bo'lim ixtiyoriy, lekin foydali: Masalan, localStorage bilan sinxronizatsiyani ta'minlash uchun custom eventlardan foydalandim.]

## Litsenziya
MIT License (yoki loyihangizga mos litsenziya).
