const themeStyles = {
  light: {
    backgroundColor: '#ffffff',
    color: 'black',
    border: '1px solid grey',
  },
  dark: {
    backgroundColor: '#333333',
    color: 'white',
    border: '1px solid white',
  },
};

const ThemedButton = ({ theme, onClick, children }) => {

  const buttonStyles = {
    ...themeStyles[theme],
  };

  return (
    <button className="theme-btn" style={buttonStyles} onClick={onClick}>
      {children} (текущая тема: {theme})
    </button>
  );
};

export default ThemedButton;