import { useSelector } from "react-redux";
import { selectStyle } from "../../store/selectors";

type Props = {
  children: React.ReactNode;
};

export default function Content({ children }: Props) {
  const style = useSelector(selectStyle);

  return (
    <main className="w-full p-4" style={{ backgroundColor: style.content }}>
      {children}
    </main>
  );
}
