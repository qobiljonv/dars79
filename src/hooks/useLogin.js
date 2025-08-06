import { useState } from "react";
import { useDispatch } from "react-redux";
import { auth, db } from "../fairbase/config";
import { login as _login } from "../app/features/userSlice";
import { signInWithEmailAndPassword } from "firebase/auth";
import toast from "react-hot-toast";
import { doc, updateDoc } from "firebase/firestore";

export const useLogin = () => {
  const [isPending, setIsPending] = useState(false);
  const dispatch = useDispatch();

  const login = async (email, password) => {
    setIsPending(true);
    try {
      const req = await signInWithEmailAndPassword(auth, email, password);

      if (!req.user) {
        throw new Error("Authentication failed");
      }

      const user = doc(db, "users", auth.currentUser.uid);
      await updateDoc(user, {
        online: true,
      });

      dispatch(_login(req.user));
      toast.success(`Welcome come back!`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsPending(false);
    }
  };

  return { login, isPending };
};
