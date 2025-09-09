import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth, db } from "../../firebase/config";
import { doc, setDoc } from "firebase/firestore";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    signup: builder.mutation({
      async queryFn({ email, password, fullName, type, addresses }) {
        try {
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
          );

          await updateProfile(userCredential.user, {
            displayName: fullName,
          });

          // Create a user document in Firestore
          const userDocRef = doc(db, "users", userCredential.user.uid);
          await setDoc(userDocRef, {
            uid: userCredential.user.uid,
            email: userCredential.user.email,
            fullName: fullName,
            type: type,
            addresses: addresses,
            createdAt: new Date().getTime(),
          });

          return { data: userCredential.user };
        } catch (error) {
          return { error: { message: error.message } };
        }
      },
    }),

    login: builder.mutation({
      async queryFn({ email, password }) {
        try {
          const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
          );

          console.log("userCredential.user", userCredential.user)
          return { data: userCredential.user };
        } catch (error) {
          return { error: { message: error.message } };
        }
      },
    }),
  }),
});

export const { useSignupMutation, useLoginMutation } = authApi;
