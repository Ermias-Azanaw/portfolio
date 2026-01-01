import { useState, useEffect } from "react";
import { Toaster as Sonner, toast } from "sonner";

const getSystemTheme = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const Toaster = (props) => {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    let currentTheme = "light";

    if (theme === "system") {
      currentTheme = getSystemTheme();
      const listener = (e) => setTheme(e.matches ? "dark" : "light");
      window
        .matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", listener);
      return () =>
        window
          .matchMedia("(prefers-color-scheme: dark)")
          .removeEventListener("change", listener);
    } else {
      currentTheme = theme;
    }

    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(currentTheme);
  }, [theme]);

  return (
    <Sonner
      theme={theme === "system" ? getSystemTheme() : theme}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
