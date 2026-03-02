export const selectCartItems = (state) =>
  Object.values(state.cart.items);

export const selectTotalItems = (state) =>
  Object.values(state.cart.items).reduce(
    (total, item) => total + item.qty,
    0
  );

export const selectSubtotal = (state) =>
  Object.values(state.cart.items).reduce(
    (total, item) => total + item.price * item.qty,
    0
  );