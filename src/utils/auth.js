import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

import { onAuthStateChanged } from "firebase/auth";

export const getCurrentUserAsync = () => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      if (user) {
        resolve({
          name: user.displayName,
          email: user.email,
          uid: user.uid,
        });
      } else {
        resolve(null);
      }
    });
  });
};

// export const getCurrentUser = () => {
//   const user = auth.currentUser;

//   return user
//     ? {
//         name: user.displayName,
//         email: user.email,
//         uid: user.uid,
//       }
//     : null;
// };

export const logout = async () => {
  await signOut(auth);
};
