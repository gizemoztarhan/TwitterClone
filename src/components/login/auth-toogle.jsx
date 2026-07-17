const AuthToogle = ({ isLoginMod, setIsLoginMod }) => {
  return (
    <p className="mt-5! select-none">
      <span className="text-gray-500">
        {isLoginMod ? "Hesabınız yoksa" : "Hesabınız varsa"}
      </span>
      <span
        onClick={() => setIsLoginMod(!setIsLoginMod)}
        className="text-blue-500 cursor-pointer ms-2! hover:underline"
      >
        {isLoginMod ? "Kaydolun" : "Giriş Yap"}
      </span>
    </p>
  );
};

export default AuthToogle;
