import { useCopy } from "../hooks/useCopy";
import styles from "./Logo.module.css";

interface LogoProps {
  size?: "small" | "medium" | "large";
  showText?: boolean;
  variant?: "dark" | "light";
}

export default function Logo({ size = "medium", showText = true, variant = "dark" }: LogoProps) {
  const { get } = useCopy();

  const iconSizes = {
    small: 28,
    medium: 36,
    large: 44,
  };

  return (
    <div className={styles.logo}>
      <img
        src={variant === "light" ? "/Logo_white_bg.svg" : "/Logo_green_bg.svg"}
        alt="QalamFlow"
        className={styles.logoIcon}
        style={{ width: iconSizes[size], height: iconSizes[size] }}
      />
      {showText && (
        <span className={`${styles.logoText} ${variant === "light" ? styles.logoTextLight : ""}`}>
          {get("app.name")}
        </span>
      )}
    </div>
  );
}
