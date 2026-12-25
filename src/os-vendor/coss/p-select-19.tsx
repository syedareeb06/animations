"use client";
import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import sample5 from '../../assets/sample-5.jpeg';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";

const users = [
  {
    avatar: sample3,
    initials: "JH",
    label: "Jenny Hamilton",
    value: "jenny",
  },
  {
    avatar: sample4,
    initials: "PS",
    label: "Paul Smith",
    value: "paul",
  },
  {
    avatar: sample5,
    initials: "LW",
    label: "Luna Wyen",
    value: "luna",
  },
];

export default function Particle() {
  return (
    <Select defaultValue={users[0]} itemToStringValue={(item) => item.value}>
      <SelectTrigger aria-label="Select user">
        <SelectValue>
          {(item) => (
            <span className="flex items-center gap-2">
              <Avatar className="[--avatar-size:--spacing(5)]">
                <AvatarImage alt={item.label} src={item.avatar} />
                <AvatarFallback>{item.initials}</AvatarFallback>
              </Avatar>
              <span className="truncate">{item.label}</span>
            </span>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectPopup>
        <SelectGroup>
          <SelectGroupLabel>Impersonate user</SelectGroupLabel>
          {users.map((item) => (
            <SelectItem key={item.value} value={item}>
              <span className="flex items-center gap-2">
                <Avatar className="[--avatar-size:--spacing(5)]">
                  <AvatarImage alt={item.label} src={item.avatar} />
                  <AvatarFallback>{item.initials}</AvatarFallback>
                </Avatar>
                <span className="truncate">{item.label}</span>
              </span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectPopup>
    </Select>
  );
}
