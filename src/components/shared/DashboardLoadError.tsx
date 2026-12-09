import { AlertTriangle } from "lucide-react";
import RefreshButton from "./RefreshButton";

interface DashboardLoadErrorProps {
  message?: string;
}

export function DashboardLoadError({ message }: DashboardLoadErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-8 text-center">
      <AlertTriangle className="h-8 w-8 text-destructive" />
      <h3 className="text-lg font-semibold">Couldn&apos;t load dashboard stats</h3>
      <p className="max-w-md text-sm text-muted-foreground">
        {message || "Something went wrong while loading your dashboard. Please try again."}
      </p>
      <RefreshButton />
    </div>
  );
}
