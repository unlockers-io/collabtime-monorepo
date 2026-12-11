import { cn } from "cn";
import { Button as EmailButton } from "react-email";

type ButtonProps = {
  children: React.ReactNode;
  fullWidth?: boolean;
  href: string;
  variant?: "primary" | "outline";
};

const BASE_CLASSES =
  "box-border rounded-lg px-5 py-3 text-center text-base font-semibold no-underline break-words whitespace-normal";

const VARIANT_CLASSES = {
  outline: "border border-border bg-card text-foreground",
  primary: "bg-primary text-primary-foreground",
};

const Button = ({ children, fullWidth = false, href, variant = "primary" }: ButtonProps) => {
  return (
    <EmailButton
      className={cn(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        fullWidth ? "block w-full max-w-full" : "inline-block",
      )}
      href={href}
    >
      {children}
    </EmailButton>
  );
};

export { Button };
