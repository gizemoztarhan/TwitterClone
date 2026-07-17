import UserAvatar from "./user-avatar";
import TextArea from "./text-area";
import Preview from "./preview";
import FormActions from "./form-actions";
import { toast } from "react-toastify";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import upload from "../../firebase/upload";
import { useState, useRef } from "react";

const PostForm = ({ user }) => {
  const [isLoading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = e.target.text.value;
    const file = e.target.image.files[0];
    // console.dir(e.target.image);

    //girdi yoksa bildirim
    if (!text.trim() && !file)
      return toast.warning("Lütfen içeriği belirleyiniz");

    //tweeti kolleksiyona kaydet
    try {
      setLoading(true);
      //resmi storage kaydet
      const imageUrl = await upload(file);
      //kolleksiyon referans al
      const collectionRef = collection(db, "tweets");
      //belgeyi kolleksiyona kaydet
      await addDoc(collectionRef, {
        content: { text, image: imageUrl },
        likes: [],
        isEdited: false,
        user: {
          id: user.uid,
          name: user.displayName,
          photo: user.photoURL,
        },
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      toast.error("HATA:" + err?.message);
      console.log(err);
    } finally {
      setLoading(false);
      //input temizle
      e.target.reset();
      setPreview(null);
    }
  };

  //resim değişince
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  // önizlemeyi kapatınca çalışır
  const close = () => {
    // önizleme state'ini
    setPreview(null);

    // file input'un value sunu temizle
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  return (
    <div className="border-b border-tw-gray p-4! flex gap-3">
      <UserAvatar photo={user?.photoURL} name={user?.displayName} />
      <form onSubmit={handleSubmit} className="w-full pt-1!">
        <TextArea />
        <Preview isLoading={isLoading} url={preview} close={close} />
        <FormActions
          isLoading={isLoading}
          handleImageChange={handleImageChange}
          fileInputRef={fileInputRef}
        />
      </form>
    </div>
  );
};

export default PostForm;
