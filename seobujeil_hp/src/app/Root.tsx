import { Outlet } from "react-router";
import { ThemeProvider } from "@figma/astraui";

export function Root() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--color-beige)] text-[var(--color-dark)] font-sans selection:bg-[var(--color-sage-light)]">
        <Outlet />
      </div>
    </ThemeProvider>
  );
}
