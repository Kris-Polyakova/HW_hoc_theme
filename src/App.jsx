import { useState } from 'react';
import { withTheme } from './hoc/withTheme';
import ThemedButton from './components/ThemedButton';

const ThemedButtonWithTheme = withTheme(ThemedButton);

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const handleButtonClick = () => {
    alert(`Кнопка нажата в ${theme} теме!`);
  };

  return (
    <div className='container'>
      <button
        className='btn'
        onClick={toggleTheme}
      >
        Переключить на {theme === 'light' ? 'темную' : 'светлую'} тему
      </button>

      <div>
        <div>
          <h3>Кнопка с темой:</h3>
          <ThemedButtonWithTheme 
            theme={theme}
            onClick={handleButtonClick}
          />
        </div>
      </div>
    </div>
  );
}

export default App;