import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import PageLoader from "../components/loader/page-loader";
import { toast } from "react-toastify";
import { auth } from "../firebase";

const Protected = () => {
  //oturumu açık olan kullanıcını state i

  const [user, setUser] = useState(undefined);

  //kullanıcının oturumm verisine eriş
  useEffect(() => {
    //oturum verisine abone ol
    const unsub = onAuthStateChanged(auth, (activeUser) => setUser(activeUser));

    //component ekrandan ayrılınca abonelik sonlandır
    return () => unsub();
  }, []);

  //oturum verisi gelene kadar ekrana loader bas
  if (!user === undefined) return <PageLoader />;

  //kullanıcı oturumm kapalıysa veya emaili doğrulanmadıysa logine yönlendir

  if (user === null || user?.emailVerified === false) {
    if (user?.emailVerified === false) toast.info("Mailinizi doğrulayın");

    //anasayfaya yönlendir
    return <Navigate to="/" replace />;
  }

  // kullanıcı oturum açıksa sayfayı göster
  return <Outlet context={user} />;
};

export default Protected;
