import { Modal } from "@mui/material";
import type React from "react";
import { useSelector } from "react-redux";
import { selectStyle } from "../../store/selectors";

type Props = {
  open: boolean;
  onClose: React.Dispatch<React.SetStateAction<boolean>>;
  children: React.ReactNode;
};

export default function MuiModal({ children, open, onClose }: Props) {
  const style = useSelector(selectStyle);

  return (
    <Modal open={open} onClose={() => onClose(false)}>
      <div
        className="w-1/2 m-auto mt-10 rounded-lg p-10"
        style={{ backgroundColor: style.content }}
      >
        {children}
      </div>
    </Modal>
  );
}
