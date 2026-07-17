import Aside from "../../components/feed/aside"
import Main from "../../components/feed/main"
import Nav from "../../components/feed/nav"
import { useOutletContext } from "react-router-dom"
const Feed = () => {
  const user = useOutletContext();
  return (
    <div className='min-h-screen  bg-primary text-secondary overflow-hidden grid grid-cols-[1fr_minmax(300px,600px)_1fr]'>
      <Nav user={user}/>

      <Main user={user}/>

      <Aside/>
    </div>
  )
}

export default Feed