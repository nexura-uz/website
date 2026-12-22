import { Send } from "lucide-react";
import { telegramLink } from "@/site.config";

export function TelegramButton({ label, text }: { label: string; text: string }) {
  return (
    <a
      href={telegramLink(text)}
      target="_blank"
      rel="noopener"
      className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-base font-medium text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <Send aria-hidden className="size-[18px]" />
      {label}
    </a>
  );
}
