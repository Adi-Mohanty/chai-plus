import { getFirestore, doc, getDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";

async function testIsAdmin() {
  const auth = getAuth();
  const db = getFirestore();

  console.log("auth : ", auth);
  console.log("auth.currentUser : ", auth?.currentUser);


  if (!auth?.currentUser) {
    console.log("User is not logged in");
    return;
  }

  const userRef = doc(db, "users", auth?.currentUser?.uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const data = userSnap.data();
    console.log("User type:", data.type);
    console.log("isAdmin:", data.type === "admin");
  } else {
    console.log("User document not found");
  }
}

export default testIsAdmin;
