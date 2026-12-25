import sample3 from '../../assets/sample-3.jpeg';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";

export default function Particle() {
  return (
    <div className="relative">
      <Avatar>
        <AvatarImage
          alt="User"
          src={sample3}
        />
        <AvatarFallback>LT</AvatarFallback>
      </Avatar>
      <span className="sr-only">Offline</span>
      <span
        aria-hidden="true"
        className="absolute end-0 bottom-0 size-2 rounded-full bg-muted-foreground outline-2 outline-background"
      />
    </div>
  );
}
