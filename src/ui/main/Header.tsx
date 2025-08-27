import { useSelector } from "react-redux";
import { selectStyle } from "../../store/selectors";

export default function Header() {
  const style = useSelector(selectStyle);

  return (
    <header
      className="w-full h-20 text-2xl items-center flex pl-2"
      style={{ backgroundColor: style.header ?? "#FFF" }}
    >
      <h1>Style your APP!</h1>
    </header>
  );
}
