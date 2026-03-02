import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      id: 1,
      title: "Pink Party Dress",
      price: 12999,
      image:
        "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03",
    },
    {
      id: 2,
      title: "Floral Summer Dress",
      price: 8999,
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8",
    },
    {
      id: 3,
      title: "Elegant Satin Top",
      price: 6999,
      image:
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
    },
    {
      id: 4,
      title: "Luxury Skirt Set",
      price: 15999,
      image:
        "https://images.unsplash.com/photo-1550639525-c97d455acf70",
    },
  ],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productsSlice.reducer;