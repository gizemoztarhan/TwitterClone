import { useState } from "react";
import AuthToogle from "./auth-toogle";
import EmailInput from "./email-ınput";
import ForgotPassword from "./forgot-password";
import PasswordInput from "./password-ınput";
import SubmitButton from "./submit-button";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { toast } from "react-toastify";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();

  const [isLoginMod, setIsLoginMod] = useState(true);
  // console.log(auth.currentUser)

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData.entries());

    try {
      if (isLoginMod) {
        //giriş yapma modundaysa
        const res = await signInWithEmailAndPassword(auth, email, password);
        //mail doğrulamamış ise
        if (!res.user.emailVerified) {
          return toast.info("Lütfen mailinizi doğrulayın");
        }
        navigate("/feed");
        toast.success("Hesaba giriş yapıldı");
      } else {
        //kaydol
        const res = await createUserWithEmailAndPassword(auth, email, password);

        //doğrulama epostası
        await sendEmailVerification(res.user);
        //giriş moduna geç
        setIsLoginMod(true);
        //bildirim gönder
        toast.info("Mailinize doğrulama e-postası gönderildi");
      }
    } catch (error) {
      toast.error("Hata:" + error.code);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <EmailInput />

      <PasswordInput />

      <ForgotPassword isLoginMod={isLoginMod} />

      <SubmitButton isLoginMod={isLoginMod} />

      <AuthToogle isLoginMod={isLoginMod} setIsLoginMod={setIsLoginMod} />
    </form>
  );
};

export default LoginForm;
