import { TextModal } from "./TextModal";
import { FontModal } from "./FontModal";
import { ColorPicker } from "./ui/color-picker";

export function Dock({
  text,
  setText,
  font,
  setFont,
  backgroundColor,
  setBackgroundColor,
  textColor,
  setTextColor,
}: {
  text: string;
  setText: (text: string) => void;
  font: string;
  setFont: (font: string) => void;
  backgroundColor: string;
  setBackgroundColor: (color: string) => void;
  textColor: string;
  setTextColor: (color: string) => void;
}) {
  return (
    <div className="flex fixed bottom-20 left-1/2 transform -translate-x-1/2 gap-2 flex-row items-center justify-center">
      <TextModal text={text} setText={setText} />
      <FontModal font={font} setFont={setFont} />
      <ColorPicker
        backgroundColor={backgroundColor}
        setBackgroundColor={setBackgroundColor}
        textColor={textColor}
        setTextColor={setTextColor}
      />
    </div>
  );
}
