
import Layout from "../../components/layout/Layout";
import Logo from "../../components/logo/Logo";
import { useContext, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import myContext from "../../context/myContext";
import toast from "react-hot-toast";
import { auth, fireDB } from "../../firebase/FirebaseConfig";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { cleanText, botCheck, disposableEmail, rateLimit, rateMessage, validEmail } from "../../utils/security";
import { Timestamp, doc, setDoc } from "firebase/firestore";
import Loader from "../../components/loader/Loader";

const Signup = () => {
  const { loading, setLoading } = useContext(myContext);
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [website, setWebsite] = useState("");
  const startedAt = useRef(Date.now());
  const [userSignup, setUserSignup] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const userSignupFunction = async () => {
    const botMessage = botCheck(startedAt.current, website);
    if (botMessage) return toast.error(botMessage);
    if (!userSignup.name.trim() || !userSignup.email.trim() || !userSignup.password) {
      toast.error("All fields are required");
      return;
    }
    if (!validEmail(userSignup.email)) {
      toast.error("Enter a valid email address");
      return;
    }
    if (disposableEmail(userSignup.email)) {
      toast.error("Please use a permanent email address. Temporary email is not accepted.");
      return;
    }
    const wait = rateLimit("signup", 3, 60 * 60 * 1000);
    if (wait) return toast.error(rateMessage(wait));
    if (submitting) return;
    if (userSignup.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setSubmitting(true); setLoading(true);
    try {
      const users = await createUserWithEmailAndPassword(auth, userSignup.email.trim(), userSignup.password);
      const user = {
        name: cleanText(userSignup.name, 80),
        email: users.user.email,
        uid: users.user.uid,
        role: "user",
        emailVerificationRequired: true,
        time: Timestamp.now(),
        date: new Date().toLocaleString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      };
      await setDoc(doc(fireDB, "user", users.user.uid), user);
      await sendEmailVerification(users.user);
      setUserSignup({ name: "", email: "", password: "" });
      toast.success("Account created. Verify your email before placing an order.");
      setLoading(false); setSubmitting(false);
      navigate("/login");
    } catch (error) {
      console.error(error);
      setLoading(false); setSubmitting(false);
      toast.error("Signup Failed");
    }
  };

  return (
    <Layout><div className="flex justify-center items-center min-h-[70vh] bg-paper px-4 py-10">
      {loading && <Loader />}
      <div className="w-full max-w-md p-8 bg-white border border-gray-200 rounded-2xl shadow-xl">
        <div className="mb-5 flex justify-center text-ink"><Logo size={48} /></div>
        <h2 className="text-center text-3xl font-bold text-ink mb-8">Signup</h2>

        <input aria-hidden="true" tabIndex={-1} autoComplete="off" className="hidden" value={website} onChange={(e) => setWebsite(e.target.value)} />
        <input
          type="text"
          placeholder="Full Name"
          value={userSignup.name}
          onChange={(e) => setUserSignup({ ...userSignup, name: e.target.value })}
          className="w-full mb-4 px-4 py-2 rounded-xl border border-gray-200 bg-white/50 outline-none text-ink placeholder-gray-400"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={userSignup.email}
          onChange={(e) => setUserSignup({ ...userSignup, email: e.target.value })}
          className="w-full mb-4 px-4 py-2 rounded-xl border border-gray-200 bg-white/50 outline-none text-ink placeholder-gray-400"
        />
        <input
          type="password"
          placeholder="Password, at least 8 characters"
          value={userSignup.password}
          onChange={(e) => setUserSignup({ ...userSignup, password: e.target.value })}
          className="w-full mb-6 px-4 py-2 rounded-xl border border-gray-200 bg-white/50 outline-none text-ink placeholder-gray-400"
        />

        <button disabled={submitting} type="button"
          onClick={userSignupFunction}
          className="w-full mb-4 py-3 bg-accent hover:bg-[#D19400] text-ink rounded-xl font-bold transition-all"
        >
          {submitting ? "Creating account..." : "Signup"}
        </button>

        <div className="text-center text-gray-800">
          Already have an account?{" "}
          <Link to="/login" className="text-[#8A5F00] font-bold hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div></Layout>
  );
};
export default Signup;
