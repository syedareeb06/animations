import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import sample6 from '../../assets/sample-6.jpeg';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";

export default function Particle() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Avatar className="[--avatar-size:--spacing(4)]">
          <AvatarImage
            alt="User"
            src={sample3}
          />
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <Avatar className="[--avatar-size:--spacing(6)]">
          <AvatarImage
            alt="User"
            src={sample4}
          />
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <Avatar className="[--avatar-size:--spacing(8)]">
          <AvatarImage
            alt="User"
            src={sample6}
          />
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <Avatar className="[--avatar-size:--spacing(10)]">
          <AvatarImage
            alt="User"
            src={sample4}
          />
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <Avatar className="[--avatar-size:--spacing(12)]">
          <AvatarImage
            alt="User"
            src={sample3}
          />
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex items-center gap-4">
        <Avatar className="[--avatar-size:--spacing(4)]">
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <Avatar className="[--avatar-size:--spacing(6)]">
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <Avatar className="[--avatar-size:--spacing(8)]">
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <Avatar className="[--avatar-size:--spacing(10)]">
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <Avatar className="[--avatar-size:--spacing(12)]">
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
