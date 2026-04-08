import NameDisplay from './components/NameDisplay';
import './App.css';

function App() {
  const emojis = ['😄', '🎉', '😂', '🚀', '✨', '💖', '🔥', '🎊', '😍', '🌟'];

  return (
    <div className="app-container">
      <div className="header">
        <h1>✨ Live Name Typer ✨</h1>
        <p>Type names from chat and display them with cute emojis!</p>
      </div>

      <div className="unified-container">
        <div className="display-section">
          <NameDisplay
            name=""
            emojis={emojis}
            onClear={() => {}}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
