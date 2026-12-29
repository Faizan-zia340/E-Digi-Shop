import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { auth, fireDB } from "../firebase/FirebaseConfig";
import { validId } from "../utils/security";

export async function fetchProfile(uid) {
  if (!validId(uid)) return null;
  const direct = await getDoc(doc(fireDB, "user", uid));
  if (direct.exists()) return direct.data();
  const legacy = await getDocs(query(collection(fireDB, "user"), where("uid", "==", uid)));
  return legacy.empty ? null : legacy.docs[0].data();
}

export const AuthGuard = ({ role, children }) => {
  const [state, setState] = useState("checking");
  useEffect(() => onAuthStateChanged(auth, async (current) => {
    if (!current) return setState("denied");
    try {
      const profile = await fetchProfile(current.uid);
      if (profile?.uid === current.uid && profile?.role === role) {
        localStorage.setItem("users", JSON.stringify(profile));
        setState("allowed");
      } else setState("denied");
    } catch { setState("denied"); }
  }), [role]);
  if (state === "checking") return <div className="min-h-screen bg-paper flex items-center justify-center text-ink">Checking your account...</div>;
  return state === "allowed" ? children : <Navigate to="/login" replace />;
};
