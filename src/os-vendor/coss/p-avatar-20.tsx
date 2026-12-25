import sample6 from '../../assets/sample-6.jpeg';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip";

export default function Particle() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Avatar />}>
        <AvatarImage
          alt="Frida Kahlo"
          src={sample6}
        />
        <AvatarFallback>FK</AvatarFallback>
      </TooltipTrigger>
      <TooltipPopup>Frida Kahlo</TooltipPopup>
    </Tooltip>
  );
}
