import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

const BASE_URL = "https://time.shuttlelab.org";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "zh") {
    return {
      title: "毫秒转时间（在线）– 免费毫秒时间戳转换器",
      description: "输入 13 位毫秒时间戳，即时转换为可读日期；也支持日期转毫秒。全部在浏览器中完成，完全私密。",
      alternates: { canonical: `/${locale}/tools/milliseconds-to-date`, languages: { en: "/tools/milliseconds-to-date", zh: `/${locale}/tools/milliseconds-to-date`, "x-default": "/tools/milliseconds-to-date" } },
      openGraph: { title: "毫秒转时间（在线）– 免费毫秒时间戳转换器", description: "输入 13 位毫秒时间戳，即时转换为可读日期；也支持日期转毫秒。完全私密。", siteName: "Time Shuttle", type: "website", locale: "zh_CN", alternateLocale: ["en_US"] },
      twitter: { card: "summary_large_image", title: "毫秒转时间（在线）– 免费毫秒时间戳转换器", description: "输入 13 位毫秒时间戳，即时转换为可读日期；也支持日期转毫秒。完全私密。" },
    };
  }
  return {
    title: "Milliseconds to Date Converter — Millis to Date & Date to ms",
    description: "Convert milliseconds to a date online, or a date to milliseconds. Paste a 10- or 13-digit timestamp and Time Shuttle auto-detects seconds vs millis. Free and private.",
    alternates: { canonical: "/tools/milliseconds-to-date", languages: { en: "/tools/milliseconds-to-date", zh: "/zh/tools/milliseconds-to-date", "x-default": "/tools/milliseconds-to-date" } },
    openGraph: { title: "Milliseconds to Date Converter — Millis to Date & Date to ms", description: "Convert milliseconds to a date online, or a date to milliseconds. Auto-detects 10-digit seconds vs 13-digit millis. Free and private.", siteName: "Time Shuttle", type: "website", locale: "en_US", alternateLocale: ["zh_CN"] },
    twitter: { card: "summary_large_image", title: "Milliseconds to Date Converter — Millis to Date & Date to ms", description: "Convert milliseconds to a date online, or a date to milliseconds — free and private." },
  };
}

export default async function MillisecondsToDatePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (locale === "zh") {
    const t = await getTranslations("toolPages");
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-tight mb-4">{t("millisecondsToDate.title")}</h1>
        <p className="text-lg text-muted-foreground mb-10">{t("millisecondsToDate.subtitle")}</p>
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
            <p className="text-base font-medium">{t("millisecondsToDate.openHint")}</p>
            <Link href="/zh/#tool" className="inline-flex items-center justify-center h-10 gap-1.5 rounded-lg bg-primary text-primary-foreground px-5 text-sm font-medium hover:bg-primary/80 transition-colors">
              <ArrowRight className="size-4 mr-1.5" />{t("openTool")}
            </Link>
          </CardContent>
        </Card>
        <p className="text-center text-sm text-muted-foreground mt-10">
          <Link href="/tools/milliseconds-to-date" className="underline hover:text-foreground transition-colors">{t("fullGuide")}</Link>
        </p>
      </div>
    );
  }

  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE_URL }, { "@type": "ListItem", position: 2, name: "Tools", item: `${BASE_URL}/#tool` }, { "@type": "ListItem", position: 3, name: "Milliseconds to Date" }] };
  const howToSchema = { "@context": "https://schema.org", "@type": "HowTo", name: "How to Convert Milliseconds to a Date", description: "Convert a millisecond Unix timestamp into a human-readable date, and convert a date back into milliseconds.", step: [{ "@type": "HowToStep", name: "Paste the millisecond value", text: "Paste the 13-digit millisecond timestamp into the input field on Time Shuttle." }, { "@type": "HowToStep", name: "Read the date", text: "The date appears instantly in ISO 8601, UTC, localized, and relative formats, with the milliseconds preserved." }, { "@type": "HowToStep", name: "Convert the other way", text: "Switch to Date to Timestamp mode and enter a date to get its value in milliseconds." }] };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
    { "@type": "Question", name: "How do I convert milliseconds to a date?", acceptedAnswer: { "@type": "Answer", text: "Paste the millisecond timestamp into Time Shuttle. A 13-digit value is detected as milliseconds automatically and converted to a readable date instantly, in your browser." } },
    { "@type": "Question", name: "How do I convert a date to milliseconds?", acceptedAnswer: { "@type": "Answer", text: "Switch to Date to Timestamp mode and enter any standard date string. Time Shuttle returns the Unix value in both seconds and milliseconds, so you can copy whichever your code needs." } },
    { "@type": "Question", name: "How can I tell if a timestamp is in seconds or milliseconds?", acceptedAnswer: { "@type": "Answer", text: "Count the digits. For any date between 2001 and 2286 a seconds timestamp has 10 digits and a milliseconds timestamp has 13. Time Shuttle uses the same rule to auto-detect the unit." } },
    { "@type": "Question", name: "Why does my millisecond timestamp show as 1970?", acceptedAnswer: { "@type": "Answer", text: "You are almost certainly passing a seconds value to an API that expects milliseconds. JavaScript's Date constructor expects milliseconds, so new Date(1785397705) resolves to 1970-01-21 instead of 2026. Multiply the seconds value by 1000 first." } },
    { "@type": "Question", name: "Do milliseconds lose precision in JavaScript?", acceptedAnswer: { "@type": "Answer", text: "No. Millisecond timestamps stay well inside Number.MAX_SAFE_INTEGER, which covers roughly 285,000 years of milliseconds. Only microsecond or nanosecond values need BigInt." } },
    { "@type": "Question", name: "Is this millisecond converter free and private?", acceptedAnswer: { "@type": "Answer", text: "Yes. It is completely free with no signup, and every conversion runs locally in your browser using native JavaScript Date and Intl APIs. Nothing is sent to any server." } },
  ] };
  const techArticleSchema = { "@context": "https://schema.org", "@type": "TechArticle", headline: "Milliseconds to Date Converter — Millis to Date & Date to ms", description: "A guide to converting millisecond Unix timestamps to dates and back, covering 10-digit vs 13-digit detection, the seconds/milliseconds mix-up bug, and millisecond timestamps in every major language.", author: { "@type": "Organization", name: "Time Shuttle", url: BASE_URL }, publisher: { "@type": "Organization", name: "Time Shuttle", url: BASE_URL }, datePublished: "2026-07-30", dateModified: "2026-12-26", url: `${BASE_URL}/tools/milliseconds-to-date`, about: { "@type": "Thing", name: "Millisecond Timestamp Conversion" } };

  const snippets: { lang: string; toMillis: string; fromMillis: string }[] = [
    { lang: "JavaScript", toMillis: "Date.now()", fromMillis: "new Date(ms).toISOString()" },
    { lang: "Python", toMillis: "int(time.time() * 1000)", fromMillis: "datetime.fromtimestamp(ms / 1000, timezone.utc)" },
    { lang: "Java", toMillis: "System.currentTimeMillis()", fromMillis: "Instant.ofEpochMilli(ms)" },
    { lang: "Go", toMillis: "time.Now().UnixMilli()", fromMillis: "time.UnixMilli(ms)" },
    { lang: "PHP", toMillis: "(int) round(microtime(true) * 1000)", fromMillis: "date('c', intdiv($ms, 1000))" },
    { lang: "Ruby", toMillis: "(Time.now.to_f * 1000).to_i", fromMillis: "Time.at(ms / 1000.0).utc" },
    { lang: "C#", toMillis: "DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()", fromMillis: "DateTimeOffset.FromUnixTimeMilliseconds(ms)" },
    { lang: "PostgreSQL", toMillis: "EXTRACT(EPOCH FROM now()) * 1000", fromMillis: "to_timestamp(ms / 1000.0)" },
    { lang: "MySQL", toMillis: "UNIX_TIMESTAMP(NOW(3)) * 1000", fromMillis: "FROM_UNIXTIME(ms / 1000)" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleSchema) }} />
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Milliseconds to Date Converter — Millis to Date &amp; Date to ms</h1>
        <p className="text-lg text-muted-foreground mb-4">Paste a millisecond timestamp to get a readable date, or enter a date to get milliseconds. Time Shuttle auto-detects whether your value is in seconds or milliseconds, keeps the sub-second part intact, and runs entirely in your browser — nothing is uploaded.</p>
        <p className="text-muted-foreground mb-8">You will also see this called <strong>millis to date</strong> — &quot;millis&quot; is the everyday shorthand in Java (<code className="text-sm">System.currentTimeMillis()</code>), in log output, and in Elasticsearch&apos;s <code className="text-sm">epoch_millis</code> format. It means exactly the same thing as milliseconds, and the same field below handles it.</p>

        <Card className="border-primary/30 bg-primary/5 mb-10">
          <CardContent className="py-6">
            <p className="text-sm font-medium mb-3">Worked example</p>
            <div className="font-mono text-sm space-y-1.5 break-all">
              <p><span className="text-muted-foreground">millis&nbsp;&nbsp;</span>1785397705123</p>
              <p><span className="text-muted-foreground">ISO&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>2026-07-30T07:48:25.123Z</p>
              <p><span className="text-muted-foreground">seconds&nbsp;</span>1785397705</p>
            </div>
          </CardContent>
        </Card>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Convert Milliseconds to a Date</h2>
          <ol className="list-decimal pl-6 space-y-3">
            <li><strong>Paste the millisecond value:</strong> Drop the 13-digit number into the input field. No need to tell the tool what unit it is — a 13-digit value is read as milliseconds and a 10-digit value as seconds.</li>
            <li><strong>Read any format you need:</strong> The result appears immediately as ISO 8601, RFC 2822, UTC string, a localized date, and relative time (&quot;3 hours ago&quot;). The <code className="text-sm">.123</code> fraction is preserved in the ISO output.</li>
            <li><strong>Copy it:</strong> Every row has a one-click copy button.</li>
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Convert a Date to Milliseconds</h2>
          <p className="mb-4">The same tool runs in reverse. Switch to <strong>Date → Timestamp</strong> mode and type a date in any format JavaScript understands — <code className="text-sm">2026-07-30</code>, <code className="text-sm">2026-07-30T07:48:25.123Z</code>, or <code className="text-sm">July 30, 2026 07:48</code>. You get the Unix value in <em>both</em> seconds and milliseconds, so you can copy whichever unit your code expects.</p>
          <p className="mb-4">Converting a bare time to milliseconds works the same way — supply a full date with the time (<code className="text-sm">2026-07-30 07:48:25.123</code>) so the result is anchored to a real instant. A time on its own has no epoch offset, so any &quot;time to milliseconds&quot; conversion needs a date to attach it to.</p>
          <p>If your input has no timezone suffix it is interpreted in your local timezone. Append <code className="text-sm">Z</code> to force UTC, or use the timezone tab to pin the wall-clock time to a specific IANA zone.</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Seconds or Milliseconds? Count the Digits</h2>
          <p className="mb-4">Unix timestamps carry no unit marker, so the length of the number is the practical signal:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li><strong>10 digits = seconds.</strong> This holds for every date from 2001-09-09 through 2286-11-20.</li>
            <li><strong>13 digits = milliseconds.</strong> Same era, three extra digits of precision.</li>
            <li><strong>16 or 19 digits</strong> are microseconds and nanoseconds — common in tracing systems and in databases like ClickHouse.</li>
          </ul>
          <p>A quick sanity check: a seconds timestamp for today starts with <code className="text-sm">17…</code> and a milliseconds timestamp for today also starts with <code className="text-sm">17…</code> but is three digits longer. If your number lands in 1970 or in the year 58,000, the unit is wrong — see the next section.</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">The Seconds/Milliseconds Mix-Up (and How to Spot It)</h2>
          <p className="mb-4">This is the single most common timestamp bug, and it has two symptoms that immediately tell you which direction you got wrong.</p>
          <p className="mb-4"><strong>Symptom 1 — your date shows as January 1970.</strong> You passed <em>seconds</em> to something expecting <em>milliseconds</em>. JavaScript&apos;s <code className="text-sm">Date</code> constructor takes milliseconds, so:</p>
          <div className="rounded-md bg-muted/50 p-4 font-mono text-sm mb-4 overflow-x-auto">
            <p className="whitespace-pre">new Date(1785397705)      {"//"} 1970-01-21T15:56:37.705Z  ← wrong</p>
            <p className="whitespace-pre">new Date(1785397705000)   {"//"} 2026-07-30T07:48:25.000Z  ← right</p>
          </div>
          <p className="mb-4"><strong>Symptom 2 — an out-of-range error or an absurd year.</strong> You passed <em>milliseconds</em> to something expecting <em>seconds</em>. Python is explicit about it:</p>
          <div className="rounded-md bg-muted/50 p-4 font-mono text-sm mb-4 overflow-x-auto">
            <p className="whitespace-pre">datetime.fromtimestamp(1785397705123, timezone.utc)</p>
            <p className="whitespace-pre text-muted-foreground">{"# ValueError: year 58547 is out of range"}</p>
            <p className="whitespace-pre mt-2">datetime.fromtimestamp(1785397705123 / 1000, timezone.utc)</p>
            <p className="whitespace-pre text-muted-foreground">{"# 2026-07-30 07:48:25.123000+00:00  ← right"}</p>
          </div>
          <p>The fix in both directions is a factor of 1000: <code className="text-sm">ms = s × 1000</code>, <code className="text-sm">s = ms ÷ 1000</code>. Use integer division when going down to seconds if you want to truncate rather than round.</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Millisecond Timestamps in Every Language</h2>
          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left font-semibold py-2 pr-4 whitespace-nowrap">Language</th>
                  <th className="text-left font-semibold py-2 pr-4 whitespace-nowrap">Current time in millis</th>
                  <th className="text-left font-semibold py-2 whitespace-nowrap">Millis → date</th>
                </tr>
              </thead>
              <tbody>
                {snippets.map((s) => (
                  <tr key={s.lang} className="border-b last:border-b-0 align-top">
                    <td className="py-2.5 pr-4 font-medium whitespace-nowrap">{s.lang}</td>
                    <td className="py-2.5 pr-4 font-mono text-xs whitespace-nowrap">{s.toMillis}</td>
                    <td className="py-2.5 font-mono text-xs whitespace-nowrap">{s.fromMillis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-4">Shell note: <code className="text-xs">date +%s%3N</code> only works with GNU coreutils. On macOS the BSD <code className="text-xs">date</code> does not expand <code className="text-xs">%3N</code> and you get a corrupt value ending in a literal <code className="text-xs">3N</code>. Use <code className="text-xs">gdate +%s%3N</code>, or <code className="text-xs">python3 -c &apos;import time;print(int(time.time()*1000))&apos;</code>.</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Precision: When Milliseconds Are Not Enough</h2>
          <p className="mb-4">Millisecond timestamps are safe to handle as ordinary numbers in JavaScript. <code className="text-sm">Number.MAX_SAFE_INTEGER</code> is 9,007,199,254,740,991 — about 285,000 years&apos; worth of milliseconds — so there is no precision risk for any realistic date.</p>
          <p>That changes at microseconds and nanoseconds. A 19-digit nanosecond timestamp exceeds the safe integer range, and parsing it with <code className="text-sm">Number()</code> silently rounds the last digits. Use <code className="text-sm">BigInt</code> for those, or convert down to milliseconds before it reaches JavaScript. To reason about the scale gaps, the <Link href="/tools/time-unit-converter" className="underline hover:text-foreground transition-colors">time unit converter</Link> maps every unit from years down to yoctoseconds.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <Card><CardContent className="pt-6"><h3 className="font-semibold mb-2">How do I convert milliseconds to a date?</h3><p className="text-muted-foreground">Paste the 13-digit value into Time Shuttle. It is detected as milliseconds automatically and converted instantly, in your browser.</p></CardContent></Card>
            <Card><CardContent className="pt-6"><h3 className="font-semibold mb-2">How do I convert a date to milliseconds?</h3><p className="text-muted-foreground">Switch to Date → Timestamp mode and enter any standard date string. You get both the seconds and the milliseconds value, each with a copy button.</p></CardContent></Card>
            <Card><CardContent className="pt-6"><h3 className="font-semibold mb-2">Why does my timestamp show as 1970?</h3><p className="text-muted-foreground">You passed seconds to something expecting milliseconds. Multiply by 1000. <code className="text-sm">new Date(1785397705)</code> gives 1970-01-21; <code className="text-sm">new Date(1785397705000)</code> gives 2026-07-30.</p></CardContent></Card>
            <Card><CardContent className="pt-6"><h3 className="font-semibold mb-2">Do milliseconds lose precision in JavaScript?</h3><p className="text-muted-foreground">No — millisecond values stay far inside the safe integer range. Only microsecond and nanosecond timestamps need BigInt.</p></CardContent></Card>
            <Card><CardContent className="pt-6"><h3 className="font-semibold mb-2">Is it free and private?</h3><p className="text-muted-foreground">Yes. No signup, no ads, no limits. Every conversion runs locally with native JavaScript Date and Intl APIs — nothing is sent to any server.</p></CardContent></Card>
          </div>
        </section>

        <div className="text-center mb-12"><Link href="/" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-medium hover:bg-primary/80 transition-colors"><ArrowRight className="size-4 mr-2" />Try Time Shuttle Free</Link></div>

        <section className="border-t pt-8">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground/70 mb-3">Related tools</h2>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href="/tools/timestamp-to-date" className="underline hover:text-foreground transition-colors">Timestamp to Date</Link>
            <Link href="/tools/unix-timestamp-converter" className="underline hover:text-foreground transition-colors">Unix Timestamp Converter</Link>
            <Link href="/tools/current-unix-timestamp" className="underline hover:text-foreground transition-colors">Current Unix Timestamp</Link>
            <Link href="/tools/time-unit-converter" className="underline hover:text-foreground transition-colors">Time Unit Converter</Link>
            <Link href="/tools/timezone-converter" className="underline hover:text-foreground transition-colors">Timezone Converter</Link>
          </div>
        </section>
      </div>
    </>
  );
}
