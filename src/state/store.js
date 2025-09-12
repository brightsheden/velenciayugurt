// stores/UserStore.js
import { Store } from 'pullstate';
const userInfoFromStorage = localStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : null;

export const UserStore = new Store({
  user: userInfoFromStorage,        // Initialize user from localStorage
  isLoggedIn: !!userInfoFromStorage // Initialize isLoggedIn based on localStorage
});
// stores/CartStore.js
export const CartStore = new Store({
  cart: [], // Array of {id, name, price, image, quantity}
});