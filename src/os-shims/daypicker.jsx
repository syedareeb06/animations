import { Calendar } from '@/components/ui/calendar';

export function DayPicker(props) {
  return <Calendar {...props} />;
}

export function DayButton({ children, className, ...props }) {
  return (
    <button type="button" className={className} {...props}>
      {children}
    </button>
  );
}
