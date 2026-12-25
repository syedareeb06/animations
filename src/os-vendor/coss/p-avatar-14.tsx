import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import sample5 from '../../assets/sample-5.jpeg';
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/registry/default/ui/avatar";

export default function Particle() {
  return (
    <AvatarGroup className="[--avatar-size:--spacing(12)]">
      <Avatar>
        <AvatarImage
          alt="Frida Kahlo"
          src={sample3}
        />
        <AvatarFallback>FK</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage
          alt="Nadia Ekman"
          src={sample4}
        />
        <AvatarFallback>NE</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage
          alt="Eli Wren"
          src={sample5}
        />
        <AvatarFallback>EW</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  );
}
