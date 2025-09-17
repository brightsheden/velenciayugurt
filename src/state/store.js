import { Store } from 'pullstate';
const userInfoFromStorage = localStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : null;

export const UserStore = new Store({
  user: userInfoFromStorage,
  isLoggedIn: !!userInfoFromStorage
});

const cartFromStorage = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : [];

export const CartStore = new Store({
  cart: cartFromStorage,
});

// Persist cart changes to localStorage
CartStore.subscribe(s => {
  localStorage.setItem("cart", JSON.stringify(s.cart));
});