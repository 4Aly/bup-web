import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cn } from "../../lib/utils";

export function ToggleGroup({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return <ToggleGroupPrimitive.Root className={cn("inline-flex items-center gap-0.5 rounded-lg border border-zinc-800 bg-zinc-950/80 p-0.5 backdrop-blur", className)} {...props} />;
}

export function ToggleGroupItem({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      className={cn("rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors outline-none hover:text-zinc-50 focus-visible:ring-2 focus-visible:ring-emerald-400/60 data-[state=on]:bg-zinc-800 data-[state=on]:text-zinc-50", className)}
      {...props}
    />
  );
}
