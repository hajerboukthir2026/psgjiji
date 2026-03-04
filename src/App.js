import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbarr from './components/Navbarr';
import Maincaro from './components/Maincaro';
import Cardss from './components/Cardss';
import PlayersListe from './components/PlayersListe';

function App() {
  return (
    <div className="App">
      <Navbarr />
      <Maincaro />
      <Cardss />
      <PlayersListe />
    </div>
  );
}

export default App;