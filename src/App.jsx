import Navigation from "./conponents/Navigation"
import PlayerList from "./conponents/PlayerList"

const App = () => {
  return (
    <div>
      <Navigation />
      <h3 className="text-center py-3">Welcome to the FIFA Player List App</h3>
      <PlayerList />
    </div>
  )
}

export default App
