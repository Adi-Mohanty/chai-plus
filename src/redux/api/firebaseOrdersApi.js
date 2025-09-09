import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  addDoc,
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "../../firebase/config";

export const firebaseOrdersApi = createApi({
  reducerPath: "firebaseOrdersApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Orders"],
  endpoints: (builder) => ({
    addOrder: builder.mutation({
      async queryFn(newOrder) {
        try {
          const orderWithTimestamp = {
            ...newOrder,
            createdAt: Timestamp.now(),
          };

          console.log("orderWithTimestamp: ", orderWithTimestamp);
          const ordersRef = collection(db, "orders");
          await addDoc(ordersRef, orderWithTimestamp);
          return { data: { success: true } };
        } catch (error) {
          return { error: { message: error.message } };
        }
      },
      invalidatesTags: ["Orders"],
    }),

    getAllOrders: builder.query({
  async queryFn() {
    try {
      console.log("Fetching all orders...");
      const ordersRef = collection(db, "orders");
      console.log("ordersRef:", ordersRef);

      const querySnapshot = await getDocs(ordersRef);
      console.log("querySnapshot size:", querySnapshot.size);

      if (querySnapshot.empty) {
        console.log("No orders found in Firestore.");
        return { data: [] };
      }

      const orders = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      console.log("Orders fetched:", orders);
      return { data: orders };
    } catch (error) {
      console.error("Error fetching orders:", error);
      return { error: { message: error.message } };
    }
  },
  providesTags: ["Orders"],
}),

    getOrdersByUserId: builder.query({
      async queryFn(userId) {
        try {
          // console.log("Fetching orders for UID:", userId);
          const ordersRef = collection(db, "orders");
          const q = query(ordersRef, where("userId", "==", userId));

          // console.log("querySnapshot", getDocs(q));

          const querySnapshot = await getDocs(q);

          if (querySnapshot.empty) {
            console.log("No orders found for this user.");
            return { data: [] };
          }

          const orders = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

          // console.log("Orders fetched:", orders);
          return { data: orders };
        } catch (error) {
          console.error("Error fetching orders:", error);
          return { error: { message: error.message } };
        }
      },
      providesTags: (result, error, userId) =>
        result ? [{ type: "Orders", id: userId }] : [],
    }),

    getOrderById: builder.query({
      async queryFn(orderId) {
        try {
          const orderRef = doc(db, "orders", orderId);
          const orderSnap = await getDoc(orderRef);

          if (!orderSnap.exists()) {
            throw new Error("Order not found");
          }

          return { data: { id: orderSnap.id, ...orderSnap.data() } };
        } catch (error) {
          return { error: { message: error.message } };
        }
      },
    }),

    updateOrderById: builder.mutation({
      async queryFn({ orderId, updates }) {
        try {
          const orderRef = doc(db, "orders", orderId);
          await updateDoc(orderRef, updates);
          return { data: { success: true } };
        } catch (error) {
          return { error: { message: error.message } };
        }
      },
      invalidatesTags: (result, error, { orderId }) => [
        { type: "Orders", id: orderId },
      ],
    }),
  }),
});

export const {
  useAddOrderMutation,
  useGetAllOrdersQuery,
  useGetOrdersByUserIdQuery,
  useGetOrderByIdQuery,
  useUpdateOrderByIdMutation,
} = firebaseOrdersApi;
