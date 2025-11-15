import Cinema from "./component/Cinema"
import Festival from "./component/Festival"
import It from "./component/It"
import Karnataka from "./component/Karnataka"
import Kerala from "./component/Kerala"
import Robotic from "./component/Robotic"

const App =()=>{
  return(
    <>
    <div>
      <h1>Chennai</h1>
    </div>
    <It/>
    <Robotic/>
    <Kerala/>
    <Festival/>
    <Karnataka/>
    <Cinema/>
    </>
  )
}
export default App