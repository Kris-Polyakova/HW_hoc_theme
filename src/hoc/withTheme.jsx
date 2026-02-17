export function withTheme(WrappedComponent) {
  
  const WithTheme = (props) => {
    const { theme, ...restProps } = props;
    return <WrappedComponent theme={theme} {...restProps} />;
  };

  return WithTheme;
}