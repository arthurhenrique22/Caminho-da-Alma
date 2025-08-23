import { HeartHandshake } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center justify-center gap-2" >
        <HeartHandshake className="h-7 w-7 text-primary" />
        <div className="flex flex-col">
            <span className="text-xl font-bold font-headline text-foreground tracking-wide leading-none">
                Fernanda Almeida
            </span>
            <span className="text-sm font-medium text-muted-foreground leading-none mt-1">
                Psicóloga
            </span>
        </div>
    </div>
  );
}
