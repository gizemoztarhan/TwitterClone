const SubmitButton = ({ isLoginMod }) => {
  return (
    <button className="submit-button mt-10!">
      {isLoginMod ? "Giriş Yap" : " Kaydol"}
    </button>
  );
};

export default SubmitButton;
