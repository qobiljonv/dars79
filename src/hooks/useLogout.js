import { useState } from "react";
import { useDispatch } from "react-redux";
import { auth, db } from "../fairbase/config";
import { logOut } from "../app/features/userSlice";
import { signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { doc, updateDoc } from "firebase/firestore";

export const useLogout = () => {
  const [isPending, setIsPending] = useState(false);
  const dispatch = useDispatch();

  const logout = async () => {
    setIsPending(true);
    try {
      const user = doc(db, "users", auth.currentUser.uid);
      await updateDoc(user, {
        online: false,
      });

      await signOut(auth);

      dispatch(logOut());
      toast.success(`Seen you agein!`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsPending(false);
    }
  };

  return { logout, isPending };
};
