import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import sample5 from '../../assets/sample-5.jpeg';
import sample6 from '../../assets/sample-6.jpeg';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AvatarDefault() {
  return (
    <Avatar>
      <AvatarImage src={sample3} />
      <AvatarFallback>TB</AvatarFallback>
    </Avatar>
  );
}
