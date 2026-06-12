import TestComponent from './components/TestComponent';
import './App.css';

function App() {
  return (
    <div className="app">

      <a href="/src/assets/app-release.apk" download="app-release.apk">
        下载app-release.apk
      </a>
      <TestComponent />
    </div>
  );
}

export default App;
