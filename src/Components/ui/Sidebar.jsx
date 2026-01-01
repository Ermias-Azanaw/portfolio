import * as React from "react";
import { cn } from "../../lib/utils";

const SidebarContext = React.createContext(null);

function SidebarProvider({ children, defaultOpen = true }) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <SidebarContext.Provider value={{ open, setOpen }}>
      {children}
    </SidebarContext.Provider>
  );
}

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}

function Sidebar({ className, ...props }) {
  const { open } = useSidebar();

  return (
    <aside
      className={cn(
        "relative flex h-full flex-col border-r bg-background transition-all",
        open ? "w-64" : "w-16",
        className
      )}
      {...props}
    />
  );
}

function SidebarTrigger({ className, ...props }) {
  const { open, setOpen } = useSidebar();

  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={cn(
        "inline-flex items-center justify-center rounded-md border p-2 text-sm hover:bg-accent",
        className
      )}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }) {
  return (
    <div
      className={cn("flex h-14 items-center border-b px-4", className)}
      {...props}
    />
  );
}

function SidebarContent({ className, ...props }) {
  return (
    <div className={cn("flex-1 overflow-auto p-4", className)} {...props} />
  );
}

function SidebarFooter({ className, ...props }) {
  return <div className={cn("border-t p-4", className)} {...props} />;
}

function SidebarItem({ className, ...props }) {
  return (
    <div
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent",
        className
      )}
      {...props}
    />
  );
}

export {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarItem,
  useSidebar,
};
