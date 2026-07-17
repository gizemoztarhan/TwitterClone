import { AiOutlineEye as Show , AiOutlineEyeInvisible as Hide} from "react-icons/ai"
import { useState } from "react"

const PasswordInput = () => {
const [isShow,setIsshow]= useState(false)

  return (
    <div className='mt-5!'>
        <label htmlFor="password">Şifre
            <div className="relative">
            <input type={isShow ? "text" : "password"} name='password'autoComplete="current-password" className='input' />
            <button type="button"onClick={()=>setIsshow(!isShow)} className="absolute end-3 top-[50%] translate-y-[-40%] text-zinc-700 text-xl cursor-pointer">
                {isShow ? <Hide/> : <Show/>}
            </button>
            </div>
        </label>
    </div>  )
}

export default PasswordInput