import { useEffect } from "react";
import Main from "./components/Main";
import { useSelector } from "react-redux";
import { selectStyle } from "./store/selectors";
import { Content, Header } from "./ui/main";

function App() {
  const style = useSelector(selectStyle);
  useEffect(() => {
    document.body.style.setProperty("--body-bg", style.body);
    document.body.style.setProperty("--body-font-size", style.fontSize);
    document.body.style.setProperty("--body-font", style.fontColor);
    document.body.style.setProperty("--body-font-family", style.fontFamily);
  }, [style]);

  return (
    <div className="flex flex-col">
      <Header />
      <Content>
        <Main />
      </Content>
    </div>
  );
}

export default App;
