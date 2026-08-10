import { Badge, Button, Card } from "@valley-ho/ui";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-surface-page px-6 py-24">
      <Card padding={40} background="var(--color-surface-card)">
        <div className="flex flex-col items-start gap-4" style={{ maxWidth: 420 }}>
          <Badge tone="moss">Valley Ho&rsquo;</Badge>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: "var(--text-display-lg)",
              lineHeight: "var(--text-display-lg--line-height)",
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            You&rsquo;ve got something good. Let&rsquo;s get it moving.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-body-md)",
              lineHeight: "var(--text-body-md--line-height)",
              color: "var(--color-text-muted)",
              margin: 0,
            }}
          >
            This page renders the shared <code>@valley-ho/ui</code> package — same components, tokens, and
            brand voice every Valley Ho&rsquo; site will use.
          </p>
          <Button variant="primary">Let&rsquo;s get to work</Button>
        </div>
      </Card>
    </main>
  );
}
