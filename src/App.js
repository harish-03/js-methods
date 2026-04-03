import logo from './logo.svg';
import './App.css';
import Dupe from './Methods/Dupe';
import Apifetch from './DataFetch/Apifetch';
import RefHook from './hooks/refHook';
import MemoHook from './hooks/memoHook';
import InfoFetch from './Examples/InfoFetch';
import ReverseCounter from './Examples/reverseCounter';
import SearchDebounce from './Examples/searchDebounce';
import RtkCounter from './RTK/counter';
import GetAPIData from './RTK/getAPIData';
import Timer from './Examples/timer';
import MockFetch from './DataFetch/MockFetch';

function App() {
  const timer = 600
  return (
    <div className="App">
      <header className="App-header">
        {/* <Dupe/> */}
        {/* <Apifetch/> */}
        {/* <RefHook/> */}
        {/* <MemoHook/> */}
        {/* <InfoFetch/> */}
        {/* <ReverseCounter timer={timer}/> */}
        {/* <SearchDebounce/>  */}
        {/* <RtkCounter/> */}
        {/* <GetAPIData/> */}
        {/* <Timer/> */}
        <MockFetch/>
      </header>
    </div>
  );
}

export default App;
