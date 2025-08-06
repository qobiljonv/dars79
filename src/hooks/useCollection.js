import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../fairbase/config";

export const useCollection = (colName) => {
  const [data, setData] = useState();
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, colName), (snapshot) => {
      console.log(
        snapshot.docs.forEach((user) => {
          console.log({ id: user.id, ...user.data });
        })
      );
    });

    return () => unsubscribe();
  }, []);

  return { data };
};
