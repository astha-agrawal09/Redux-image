import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { changeMyProfile } from './app/features/user/UserSlice'

function App() {
  const user = useSelector(state => state.user.value)
  const image = useSelector(state => state.user.image)
  const dispatch = useDispatch()

  return (
    <>
    <div className="cs">
      <h1>{user}</h1>
      <img src={image} alt="User" width={150} style={{ borderRadius: "10px" }} />

      <br /><br />

      <button className="btn btn-dark" onClick={() => dispatch(changeMyProfile())}>
        Change Image
      </button>
      </div>
    </>
  )
}

export default App