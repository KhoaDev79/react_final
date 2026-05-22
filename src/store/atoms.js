import { atom, selector } from "recoil";

export const userState = atom({
  key: "userState",
  default: null,
});

export const cartState = atom({
  key: "cartState",
  default: [],
});

export const cartTotalState = selector({
  key: "cartTotalState",
  get: ({ get }) => {
    return 0;
  },
});
