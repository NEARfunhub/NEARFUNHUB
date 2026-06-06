import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DetailBackLinkProps {
  href: string;
  label: string;
}

export function DetailBackLink({ href, label }: DetailBackLinkProps) {
  return (
    <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2 text-muted-foreground">
      <Link href={href}>
        <ArrowLeft className="h-4 w-4" />
        {label}
      </Link>
    </Button>
  );
}
