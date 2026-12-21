import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://easyimageresizertools.com";

export const metadata: Metadata = {
  title: { absolute: "Free Photo Resizer Online – Resize JPG, PNG & WebP" },
  description: "Resize a photo online by KB file size or pixel dimensions. Edit JPG, PNG and WebP images, preview the result and download free in your browser—no sign-up.",
  alternates: { canonical: `${siteUrl}/photo-resizer` },
  openGraph: {
    title: "Free Photo Resizer Online – Resize JPG, PNG & WebP",
    description: "Resize photos online by file size or dimensions. Reduce JPG, PNG and WebP images, preview the result and download free without creating an account.",
    url: `${siteUrl}/photo-resizer`,
    type: "article",
  },
};

const linkStyle = { color: "#176b50", fontWeight: 700 };

export default function PhotoResizerPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "40px 24px 72px", lineHeight: 1.8, color: "#202923" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is this photo resizer free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The photo tools are currently free to use and do not require an account."
      }
    },
    {
      "@type": "Question",
      "name": "Can I resize JPG, PNG and WebP photos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The workspace accepts JPG/JPEG, PNG and WebP images."
      }
    },
    {
      "@type": "Question",
      "name": "Can I set an exact photo size in KB?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can choose a maximum target such as 20KB, 50KB or 100KB, or enter a custom target between 5KB and 2,000KB. The final file size depends on the source photo and compression limits."
      }
    },
    {
      "@type": "Question",
      "name": "Can I change photo width and height?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Select Custom dimensions in the workspace and enter the width and height required by your destination."
      }
    }
  ]
}) }} />
      <Link href="/" style={linkStyle}>← Easy Image Resizer Tools home</Link>
      <header style={{ margin: "30px 0" }}>
        <p style={{ color: "#176b50", fontWeight: 700, letterSpacing: 2, fontSize: 12 }}>FREE ONLINE PHOTO TOOL</p>
        <h1 style={{ fontSize: 40, lineHeight: 1.15 }}>Free Photo Resizer Online</h1>
        <p>Need to resize a photo for a website, online form, profile or document? Use this free photo resizer to adjust a JPG, PNG or WebP image by file size or dimensions. Preview the processed photo and download it directly in your browser without creating an account.</p>
        <p><Link href="/#tools" style={linkStyle}>Open image resizing tools →</Link></p>
      </header>

      <section>
        <h2>Which photo resize setting should you choose?</h2>
        <p><strong>Quick answer:</strong> Choose a KB target when the upload rule is about maximum file size. Choose custom dimensions when it specifies pixel width and height. If the form gives both requirements, check both after processing.</p>
        <ul>
          <li><strong>File-size limit:</strong> use 20KB, 50KB, 100KB or a custom KB target.</li>
          <li><strong>Pixel dimensions:</strong> use Custom dimensions and enter the exact width and height requested.</li>
          <li><strong>Format:</strong> select an output format accepted by the destination; do not assume every portal accepts WebP.</li>
        </ul>
      </section>

      <section>
        <h2>Resize a photo by file size or dimensions</h2>
        <p>Different websites ask for different image requirements. Some set a maximum file size in KB, while others specify exact width and height in pixels. Choose the setting that matches the instructions for the website or form where you plan to use your photo.</p>
        <ul>
          <li><Link href="/resize-image-to-20kb" style={linkStyle}>20KB photo resizer</Link> for forms with a small file-size limit.</li>
          <li><Link href="/resize-image-to-50kb" style={linkStyle}>50KB photo resizer</Link> when the maximum is 50KB.</li>
          <li><Link href="/resize-image-to-100kb" style={linkStyle}>100KB photo resizer</Link> for a 100KB maximum.</li>
          <li>Custom KB size to set a limit from 5KB to 2,000KB.</li>
          <li>Custom dimensions to enter the required width and height in pixels.</li>
        </ul>
      </section>

      <section>
        <h2>How to resize a photo online</h2>
        <ol>
          <li>Open the <Link href="/#tools" style={linkStyle}>image workspace</Link>.</li>
          <li>Select a target file size, custom dimensions or another image tool.</li>
          <li>Choose a JPG, PNG or WebP photo from your device. The current input limit is 20MB.</li>
          <li>Adjust the available settings and select <strong>Process image</strong>.</li>
          <li>Review the before-and-after preview, output dimensions and file size.</li>
          <li>Download the result after confirming that it meets your destination's requirements.</li>
        </ol>
      </section>

      <section>
        <h2>Which photo formats are supported?</h2>
        <p>The photo workspace accepts JPG/JPEG, PNG and WebP images. The best output format depends on the image and the website receiving it. JPG is often suitable for photographs, PNG can be useful for graphics and transparency, and WebP can create compact files where it is accepted. Always follow the format listed in the upload instructions.</p>
      </section>

      <section>
        <h2>Will resizing reduce photo quality?</h2>
        <p>Reducing file size can lower image quality, and changing dimensions can remove detail or make a photo appear smaller. Start with a clear original, avoid reducing dimensions more than necessary, and inspect faces, text and fine details in the preview. A selected KB value is a maximum target, not a guarantee that every photo can reach that size while remaining clear.</p>
      </section>

      <section>
        <h2>Can I resize a photo on my phone?</h2>
        <p>Yes. Open Easy Image Resizer Tools in a modern mobile browser, select a photo from your device, choose the required settings and process it. Check the downloaded file in your device's downloads or gallery before uploading it to another app or website.</p>
      </section>

      <section>
        <h2>Are photos uploaded to a server?</h2>
        <p>Photo selection and image processing happen in your browser. Easy Image Resizer Tools does not intentionally upload the selected image to its application servers. Your browser handles the preview and output file. Avoid processing confidential photos on shared devices, and read the <Link href="/privacy-policy" style={linkStyle}>Privacy Policy</Link> for details about website data.</p>
      </section>

      <section>
        <h2>More free image tools and guides</h2>
        <ul>
          <li><Link href="/" style={linkStyle}>Online image resizer and photo tools</Link></li>
          <li><Link href="/image-compressor" style={linkStyle}>Image compressor</Link></li>
          <li><Link href="/passport-photo-resizer" style={linkStyle}>Passport photo resizer</Link></li>
          <li><Link href="/signature-resizer" style={linkStyle}>Signature resizer</Link></li>
          <li><Link href="/guides" style={linkStyle}>Image resizing guides and FAQs</Link></li>
        </ul>
      </section>

      <section>
        <h2>Frequently asked questions</h2>
        <h3>Q1. Is this photo resizer free?</h3>
        <p>Yes. The photo tools are currently free to use and do not require an account.</p>
        <h3>Q2. Can I resize JPG, PNG and WebP photos?</h3>
        <p>Yes. The workspace accepts JPG/JPEG, PNG and WebP images.</p>
        <h3>Q3. Can I set an exact photo size in KB?</h3>
        <p>You can choose a maximum target such as 20KB, 50KB or 100KB, or enter a custom target between 5KB and 2,000KB. The final file size depends on the source photo and compression limits.</p>
        <h3>Q4. Can I change photo width and height?</h3>
        <p>Yes. Select Custom dimensions in the workspace and enter the width and height required by your destination.</p>
      </section>

      <p style={{ marginTop: 36 }}><Link href="/#tools" style={linkStyle}>Resize your photo now →</Link></p>
    </main>
  );
}
