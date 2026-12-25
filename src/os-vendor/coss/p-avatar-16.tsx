import sample6 from '../../assets/sample-6.jpeg';
import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/registry/default/ui/avatar";

export default function Particle() {
  return (
    <AvatarGroup topmost="last">
      <Avatar>
        <AvatarImage
          alt="Frida Kahlo"
          src={sample6}
        />
        <AvatarFallback>FK</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage
          alt="Nadia Ekman"
          src={sample3}
        />
        <AvatarFallback>NE</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage
          alt="Eli Wren"
          src={sample4}
        />
        <AvatarFallback>EW</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+2</AvatarGroupCount>
    </AvatarGroup>
  );
}
