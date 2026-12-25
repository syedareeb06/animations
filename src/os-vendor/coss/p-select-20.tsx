"use client";
import sample6 from '../../assets/sample-6.jpeg';
import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";

const users = [
  {
    avatar: sample6,
    initials: "JH",
    label: "Jenny Hamilton",
    username: "@jennycodes",
    value: "jenny",
  },
  {
    avatar: sample3,
    initials: "PS",
    label: "Paul Smith",
    username: "@paulsmith",
    value: "paul",
  },
  {
    avatar: sample4,
    initials: "LW",
    label: "Luna Wyen",
    username: "@wyen.luna",
    value: "luna",
  },
];

export default function Particle() {
  return (
    <Select defaultValue={users[0]} itemToStringValue={(item) => item.value}>
      <SelectTrigger aria-label="Select user" className="h-auto py-1.5">
        <SelectValue>
          {(item) => (
            <span className="flex items-center gap-2">
              <Avatar>
                <AvatarImage alt={item.label} src={item.avatar} />
                <AvatarFallback>{item.initials}</AvatarFallback>
              </Avatar>
              <span className="flex flex-col text-left">
                <span className="truncate font-medium">{item.label}</span>
                <span className="truncate text-muted-foreground text-xs">
                  {item.username}
                </span>
              </span>
            </span>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {users.map((item) => (
          <SelectItem className="py-1.5" key={item.value} value={item}>
            <span className="flex items-center gap-2">
              <Avatar>
                <AvatarImage alt={item.label} src={item.avatar} />
                <AvatarFallback>{item.initials}</AvatarFallback>
              </Avatar>
              <span className="flex flex-col">
                <span className="truncate font-medium">{item.label}</span>
                <span className="truncate text-muted-foreground text-xs">
                  {item.username}
                </span>
              </span>
            </span>
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}
