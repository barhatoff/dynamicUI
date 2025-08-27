import { useEffect, useState } from "react";
import { MuiSelect } from "../mui";
import { useDispatch, useSelector } from "react-redux";
import { selectStyle, selectTheme } from "../../store/selectors";
import { constants } from "../../constants";
import { modificateFontFamily } from "../../store/slices/pallete.slice";

export default function FontFamilySelecter() {
  const style = useSelector(selectStyle);
  const { mode } = useSelector(selectTheme);
  const dispatch = useDispatch();

  const [font, setFont] = useState(style.fontFamily);

  useEffect(() => {
    setFont(style.fontFamily);
  }, [style]);

  return (
    <div className="w-50">
      <MuiSelect
        label="Font-family"
        options={constants.fontStacks}
        value={font}
        onChange={(v) => {
          setFont(v);
          dispatch(modificateFontFamily({ mode, value: v }));
        }}
        style={style}
      />
    </div>
  );
}
