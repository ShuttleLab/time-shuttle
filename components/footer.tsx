"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const CURRENT_HOST = "time.shuttlelab.org";
const SIBLING_SITES: { name: string; host: string; featured?: boolean }[] = [
  { name: "PPT", host: "ppt.shuttlelab.org", featured: true },
  { name: "Note", host: "note.shuttlelab.org", featured: true },
  { name: "Status", host: "status.shuttlelab.org", featured: true },
  { name: "PDF2Word", host: "pdf2docx.shuttlelab.org", featured: true },
  { name: "Clipboard", host: "clipboard.shuttlelab.org" },
  { name: "File", host: "file.shuttlelab.org" },
  { name: "JSON", host: "json.shuttlelab.org" },
  { name: "YAML", host: "yaml.shuttlelab.org" },
  { name: "Message", host: "msg.shuttlelab.org" },
  { name: "Docx", host: "docx.shuttlelab.org" },
  { name: "Image", host: "image.shuttlelab.org" },
  { name: "PDF", host: "pdf.shuttlelab.org" },
  { name: "Diff", host: "diff.shuttlelab.org" },
  { name: "QR", host: "qr.shuttlelab.org" },
  { name: "Base64", host: "base64.shuttlelab.org" },
  { name: "URL", host: "url.shuttlelab.org" },
  { name: "Regex", host: "regex.shuttlelab.org" },
  { name: "Time", host: "time.shuttlelab.org" },
  { name: "SMS Forwarder", host: "smsforwarder.shuttlelab.org" },
  { name: "NetPulse", host: "netpulse.shuttlelab.org" },
];

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-muted border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link href="/about" className="hover:text-foreground transition-colors">{t("common.about")}</Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href="/privacy" className="hover:text-foreground transition-colors">{t("common.privacyPolicy")}</Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href="/terms" className="hover:text-foreground transition-colors">{t("common.terms")}</Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href="/terms#refund" className="hover:text-foreground transition-colors">{t("common.refundPolicy")}</Link>
            <span className="text-muted-foreground/30">|</span>
            <a href="mailto:support@shuttlelab.org" className="hover:text-foreground transition-colors">{t("common.contact")}</a>
            <span className="text-muted-foreground/30">|</span>
            <a href="https://github.com/ShuttleLab" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">{t("common.feedback")}</a>
          </div>
          <div className="flex flex-col items-center gap-1.5 pt-1">
            <span className="text-xs uppercase tracking-wider text-muted-foreground/70">{t("common.alsoFrom")}</span>
            <div className="flex items-center gap-x-2 gap-y-1 flex-wrap justify-center max-w-3xl">
              {SIBLING_SITES.filter((s) => s.host !== CURRENT_HOST).map((s, idx, arr) => (
                <span key={s.host} className="flex items-center gap-x-2">
                  <a
                    href={`https://${s.host}`}
                    rel="noopener"
                    className={s.featured ? "font-semibold text-foreground hover:text-primary transition-colors" : "hover:text-foreground transition-colors"}
                  >
                    {s.name}
                  </a>
                  {idx < arr.length - 1 && <span className="text-muted-foreground/30">·</span>}
                </span>
              ))}
            </div>
          </div>
          <p>&copy; {new Date().getFullYear()}{" "}<Link href="/">{t("common.allName")}</Link>. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
