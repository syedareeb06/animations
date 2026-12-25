import sample5 from '../../assets/sample-5.jpeg';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";
import { Button } from "@/registry/default/ui/button";

export default function Particle() {
  return (
    <Button className="rounded-full ps-1">
      <Avatar className="[--avatar-size:--spacing(6)]">
        <AvatarImage
          alt="Luke Tracy"
          src={sample5}
        />
        <AvatarFallback>LT</AvatarFallback>
      </Avatar>
      @georgelucas
    </Button>
  );
}
