import sample3 from '../../assets/sample-3.jpeg';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";

export default function Particle() {
  return (
    <Avatar>
      <AvatarImage
        alt="Luke Tracy"
        src={sample3}
      />
      <AvatarFallback>LT</AvatarFallback>
    </Avatar>
  );
}
