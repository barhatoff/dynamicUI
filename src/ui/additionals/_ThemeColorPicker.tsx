import PaletteIcon from "@mui/icons-material/Palette";
import { useSelector } from "react-redux";
import { selectStyle, selectTheme } from "../../store/selectors";
import { MuiButton, MuiModal, MuiSelect } from "../mui";
import { useEffect, useState } from "react";
import {
  ColorPicker,
  ColorService,
  useColor,
  type IColor,
} from "react-color-palette";
import "../../../node_modules/react-color-palette/dist/css/rcp.css";
import { constants } from "../../constants";
import { useThemeCustomizer } from "../../hooks/useThemeCustomizer";

export default function ThemeColorPicker({}) {
  const { pallete, mode } = useSelector(selectTheme);
  const style = useSelector(selectStyle);
  const { setThemeValue } = useThemeCustomizer();

  const [openModal, setOpenModal] = useState(false);

  const [color, setColor] = useColor("#FFFFFF");
  const [changeTarget, setTarget] = useState(constants.themeOptions[0]);
  const [changeTrigger, setChangeTrigger] = useState<Date>();

  // SET ICOLOR VALUE OF CURRENT TARGER
  useEffect(() => {
    const initialColor: IColor = ColorService.convert(
      "hex",
      ColorService.toHex(pallete.custom[changeTarget])
    );
    setColor(initialColor);
  }, [changeTarget]);
  // CHANGE ELEM
  useEffect(() => {
    if (changeTrigger) setThemeValue(changeTarget, color.hex);
  }, [changeTrigger]);

  if (mode === "custom")
    return (
      <div className="ml-4">
        <PaletteIcon fontSize="large" className="ml-5" />
        <MuiButton
          title={"Modificate theme"}
          event={() => setOpenModal(true)}
          style={style}
          margin="0 0 0 1rem"
        />
        <MuiModal open={openModal} onClose={setOpenModal}>
          <div>
            <div className="w-full flex m-auto flex-col">
              <MuiSelect
                label="Target"
                options={constants.themeOptions}
                value={changeTarget}
                onChange={(v) => setTarget(v)}
                style={style}
                classname="mb-5"
              />
              <ColorPicker
                color={color}
                onChange={setColor}
                onChangeComplete={() => setChangeTrigger(new Date())}
              />
            </div>
          </div>
        </MuiModal>
      </div>
    );
  return null;
}
