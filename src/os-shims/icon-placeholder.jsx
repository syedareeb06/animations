import React from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  X,
  Plus,
  Loader2,
} from 'lucide-react';

const MAP = {
  SearchIcon: Search,
  Search,
  ChevronLeftIcon: ChevronLeft,
  ChevronLeft,
  ChevronRightIcon: ChevronRight,
  ChevronRight,
  ChevronDownIcon: ChevronDown,
  ChevronDown,
  CheckIcon: Check,
  Check,
  XIcon: X,
  X,
  PlusIcon: Plus,
  Plus,
  Loader2Icon: Loader2,
  Loader2,
};

export function IconPlaceholder({ lucide, className = 'size-4', ...rest }) {
  const Icon = MAP[lucide] || Search;
  return <Icon className={className} {...rest} />;
}
