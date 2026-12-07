import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { ScanMark } from "@/components/ScanMark";

const FAQ = [
  {
    q: "Can a photo unlock it?",
    a: "Yes, a good enough one can. Turn on Require a blink in the app to stop a still photo, though not a video.",
  },
  {
    q: "What if it breaks?",
    a: "You type your password, like before. If anything gets in the way, the lock screen just asks for it.",
  },
  {
    q: "Where does my password go?",
    a: "Nowhere. It stays on your Mac, encrypted by the Secure Enclave, and only unlocks your Keychain after MacID lets you in.",
  },
  {
    q: "How do I uninstall?",
    a: "Click Uninstall in the app to remove everything. Dragging it to the Trash is safe too.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "MacID",
      description: "Face unlock for the Mac lock screen, like Face ID.",
      applicationCategory: "SecurityApplication",
      operatingSystem: "macOS 14 or later, Apple silicon",
      url: "https://macid.akshith.io",
      downloadUrl: "https://macid.akshith.io/download",
      image: "https://macid.akshith.io/opengraph-image",
      license: "https://opensource.org/licenses/MIT",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@type": "Person", name: "Akshith Garapati", url: "https://akshith.io" },
    },
    {
      "@type": "VideoObject",
      name: "MacID unlocking a MacBook with face recognition",
      description: "A MacBook opening and unlocking with MacID.",
      thumbnailUrl: "https://macid.akshith.io/demo.jpg",
      contentUrl: "https://macid.akshith.io/demo.mp4",
      uploadDate: "2026-11-20",
      duration: "PT6S",
    },
  ],
};

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <div className="w-full max-w-[34rem]">
        <ScanMark className="mb-9 h-14 w-14 text-ink" />

        <h1 className="text-[15px] tracking-[0.02em] text-ink">MacID</h1>

        <p className="mt-3 text-[15px] leading-[1.75] text-ink">
          Face ID for your Mac. Wake it, press Return on the empty password
          field, and you are in.
        </p>

        <video
          src="/demo.mp4"
          poster="/demo.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="A MacBook opening and unlocking with MacID"
          className="mt-8 aspect-video w-full border border-rule bg-field object-cover"
        />

        <div className="mt-8">
          <Download />
        </div>

        <p className="mt-8 border-t border-rule pt-6 text-[12.5px] leading-[1.75] text-muted">
          A good photo of your face could unlock MacID. Turn on Require a blink
          in the app to stop that. If anything fails, you get the normal
          password prompt. Recognition runs on device. Nothing leaves your Mac.
        </p>

        <a
          href="https://akshith.io/notes/macid"
          target="_blank"
          rel="noreferrer"
          className="group mt-6 flex items-baseline justify-between gap-4 border-y border-rule py-3.5 text-[13px] leading-snug transition-colors hover:border-ink/30"
        >
          <span>
            <span className="block text-[11px] tracking-[0.08em] text-muted">
              HOW IT WORKS
            </span>
            <span className="mt-1 block text-ink">
              MacID: Bringing Face ID to the Mac
            </span>
          </span>
          <span
            aria-hidden
            className="text-ink transition-transform group-hover:translate-x-0.5"
          >
            &rarr;
          </span>
        </a>

        <section className="mt-10">
          <h2 className="text-[11px] tracking-[0.08em] text-muted">FAQ</h2>
          <Faq items={FAQ} />
        </section>

        <footer className="mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[11px] tracking-[0.08em] text-muted">
          <a href="/privacy" className="transition-colors hover:text-ink">
            privacy
          </a>
          <span className="text-rule">/</span>
          <a
            href="https://github.com/akshithio/macid"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-ink"
          >
            github
          </a>
          <span className="text-rule">/</span>
          <span>MIT</span>
        </footer>
      </div>
    </main>
  );
}
