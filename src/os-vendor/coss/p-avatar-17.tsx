import sample6 from '../../assets/sample-6.jpeg';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";

export default function Particle() {
  return (
    <Avatar
      className="cursor-pointer outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
      render={<button aria-label="Open Frida Kahlo's profile" type="button" />}
    >
      <AvatarImage
        alt="Frida Kahlo"
        src={sample6}
      />
      <AvatarFallback>FK</AvatarFallback>
    </Avatar>
  );
}
