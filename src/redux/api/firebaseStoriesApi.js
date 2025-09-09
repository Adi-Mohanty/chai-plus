import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { db, storage } from "../../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { v4 as uuidv4 } from "uuid";

export const firebaseStoriesApi = createApi({
  reducerPath: "firebaseStoriesApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    postStory: builder.mutation({
      async queryFn({ content, hashtags, images }) {
        try {
          const imageUrls = [];

          for (let file of images) {
            const imageRef = ref(storage, `stories/${uuidv4()}-${file.name}`);
            const snapshot = await uploadBytes(imageRef, file);
            const downloadURL = await getDownloadURL(snapshot.ref);
            imageUrls.push(downloadURL);
          }

          const postData = {
            content,
            hashtags,
            images: imageUrls,
            createdAt: serverTimestamp(),
          };

          const docRef = await addDoc(collection(db, "stories"), postData);

          return { data: { id: docRef.id, ...postData } };
        } catch (error) {
          return { error: { message: error.message } };
        }
      },
    }),
  }),
});

export const { usePostStoryMutation } = firebaseStoriesApi;
