import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

export interface LegalSection { heading: string; paragraphs: string[] }

/** A plain, readable legal page (terms, privacy). Text lives in legalText.ts so it can match what customers sign in Vox. */
export default function LegalPage({ title, intro, effective, sections }: { title: string; intro: string; effective: string; sections: LegalSection[] }) {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4 gradient-text" data-testid="text-page-title">{title}</h1>
        <p className="text-sm text-muted-foreground mb-8">Effective {effective}</p>
        <Card className="glass-effect">
          <CardContent className="p-6 sm:p-8 space-y-8">
            <p className="leading-relaxed">{intro}</p>
            {sections.map((s) => (
              <section key={s.heading} aria-labelledby={s.heading}>
                <h2 id={s.heading} className="font-display text-xl font-semibold mb-3 text-primary">{s.heading}</h2>
                {s.paragraphs.map((p, i) => <p key={i} className="leading-relaxed text-muted-foreground mb-3 last:mb-0">{p}</p>)}
              </section>
            ))}
            <p className="text-sm text-muted-foreground border-t border-border pt-6">
              Questions: <a className="text-primary hover:underline" href="mailto:riley@moderntechwizards.com">riley@moderntechwizards.com</a>.
              {" "}See also our <Link href={title.startsWith("Terms") ? "/privacy" : "/terms"} className="text-primary hover:underline">{title.startsWith("Terms") ? "Privacy Policy" : "Terms of Service"}</Link>.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
