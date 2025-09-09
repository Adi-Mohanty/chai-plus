import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

export const firebaseUserApi = createApi({
  reducerPath: "firebaseUserApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Users"],
  endpoints: (builder) => ({
    getUserById: builder.query({
      async queryFn(uid) {
        try {
          const userRef = doc(db, "users", uid);
          const userSnap = await getDoc(userRef);

          if (!userSnap.exists()) {
            throw new Error("User not found");
          }

          const userData = { id: userSnap.id, ...userSnap.data() };
          return { data: userData };
        } catch (error) {
          return { error: { message: error.message } };
        }
      },
      providesTags: (result, error, uid) =>
        result ? [{ type: "Users", id: uid }] : [],
    }),

    updateUserById: builder.mutation({
      async queryFn({ uid, updates }) {
        try {
          const userRef = doc(db, "users", uid);
          await updateDoc(userRef, updates);
          return { data: { success: true } };
        } catch (error) {
          return { error: { message: error.message } };
        }
      },
      invalidatesTags: (result, error, { uid }) => [{ type: "Users", id: uid }],
    }),
  }),
});

export const { useGetUserByIdQuery, useUpdateUserByIdMutation } =
  firebaseUserApi;
