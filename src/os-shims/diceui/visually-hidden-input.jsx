export function VisuallyHiddenInput({ value, name, ...props }) {
  return <input type="hidden" name={name} value={value ?? ''} readOnly {...props} />;
}
export default VisuallyHiddenInput;
