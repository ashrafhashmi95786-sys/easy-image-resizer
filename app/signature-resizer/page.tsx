import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://easyimageresizertools.com";

export const metadata: Metadata = {
  title: "Signature Size Reducer Online – 140×60 Pixels",
  description: "Use this free signature size reducer to resize a signature image to a 140 × 60 pixel starter size. Preview and download in your browser; check your form's rules.",
  alternates: { canonical: `${siteUrl}/signature-resizer` },
  openGraph: {
    title: "Signature Size Reducer Online – 140×60 Pixels",
    description: "Reduce signature image size online with a 140 × 60 pixel starter preset. Preview and download free, then check the exact dimensions and file-size limit on your form.",
    url: `${siteUrl}/signature-resizer`,
    type: "article",
  },
};

const linkStyle = { color: "#176b50", fontWeight: 700 };

export default function SignatureResizerPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "40px 24px 72px", lineHeight: 1.8, color: "#202923" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Q1. Is this signature resizer free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. It is currently free to use and does not require sign-up."
      }
    },
    {
      "@type": "Question",
      "name": "Q2. Can I resize my signature to 140 × 60 pixels?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Select the Signature resize tool to use the 140 × 60 pixel starter preset. Confirm the required dimensions for your particular application before submitting."
      }
    },
    {
      "@type": "Question",
      "name": "Q3. Can I use the resized signature for every government form?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not necessarily. Each form may have its own image dimensions, file-size and format requirements. Always follow the official instructions."
      }
    },
    {
      "@type": "Question",
      "name": "Q4. Does the tool make the signature background transparent?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. It does not remove or replace the background."
      }
    },
    {
      "@type": "Question",
      "name": "Q5. Can I resize my signature to 20KB?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The signature preset sets dimensions to 140 × 60 pixels, not a guaranteed 20KB file size. If your form requires both limits, use the 20KB image resizer after resizing, then verify both the final dimensions and file size."
      }
    }
  ]
}) }} />
      <Link href="/" style={linkStyle}>← Easy Image Resizer Tools home</Link>
      <header style={{ margin: "30px 0" }}>
        <p style={{ color: "#176b50", fontWeight: 700, letterSpacing: 2, fontSize: 12 }}>FREE ONLINE IMAGE TOOL</p>
        <h1 style={{ fontSize: 40, lineHeight: 1.15 }}>Signature Resizer Online – Resize Signature to 140×60 Pixels</h1>
        <p>Use this free online signature resizer to resize a scanned or photographed signature with a 140 × 60 pixel starter preset. Preview your signature image and download the result in your browser without creating an account. The preset is a starting point—always check the exact dimensions and file-size rules for your form.</p>
        <p><Link href="/?tool=signature#tools" style={linkStyle}>Open the Signature resize tool →</Link></p>
      </header>

      <section>
        <h2>Signature upload checklist</h2>
        <p><strong>Quick answer:</strong> The 140 × 60 pixel setting is a starter preset, not a universal requirement. Use it only when it matches the dimensions stated by the receiving form.</p>
        <ul>
          <li>Check the official pixel dimensions and maximum file size before resizing.</li>
          <li>Confirm the accepted image format and any background or colour requirements.</li>
          <li>After downloading, reopen the file and verify that the signature is fully visible and readable.</li>
          <li>Do not rely on the preset alone as proof that a government, bank or exam portal will accept the image.</li>
        </ul>
      </section>
      <section>
        <h2>Why use this online signature resizer?</h2>
        <ul>
          <li>Resize a signature image with a 140 × 60 pixel starter preset.</li>
          <li>Preview the result before downloading it.</li>
          <li>Choose JPG, PNG or WebP as the input image format.</li>
          <li>Process the selected image locally in your browser, without intentionally uploading it to the application servers.</li>
          <li>Use the tool without creating an account.</li>
        </ul>
      </section>
      <section>
        <h2>How to resize a signature image</h2>
        <ol>
          <li>Open the <Link href="/?tool=signature#tools" style={linkStyle}>Easy Image Resizer Tools workspace</Link>.</li>
          <li>Select <strong>Signature resize</strong> from the available tools.</li>
          <li>Choose your signature image in JPG, PNG or WebP format (up to 20MB).</li>
          <li>Preview the image and select <strong>Process image</strong>.</li>
          <li>Check the dimensions and appearance, then download the result.</li>
        </ol>
      </section>
      <section>
        <h2>What size does this signature resizer use?</h2>
        <p>The current starter preset creates an image that is 140 × 60 pixels. This is a general preset only, not a universal signature standard. Government forms, exam portals, banks and other websites may require different pixel dimensions, file formats, file-size limits or background rules. Check the instructions for the exact form before uploading.</p>
      </section>
      <section>
        <h2>Tips for a clear signature image</h2>
        <ul>
          <li>Sign on clean, plain paper using a dark pen.</li>
          <li>Capture the signature in good, even lighting.</li>
          <li>Keep the signature fully inside the image before resizing.</li>
          <li>Use a sharp source image so the resized result remains legible.</li>
          <li>Review the downloaded file at full size and confirm it meets the destination form's rules.</li>
        </ul>
      </section>
      <section>
        <h2>How to prepare a signature for an online form</h2>
        <p>Start by checking the official upload instructions for the exact pixel width, pixel height, maximum file size, accepted format and background requirements. Use the 140 × 60 pixel signature preset only when those dimensions match the form. After processing, open the downloaded image and verify that the signature is readable and that its dimensions and file size meet the stated limits.</p>
        <p>Different portals use different specifications. A 140 × 60 pixel image is a convenient starter preset, not a guarantee that a bank, exam portal or government website will accept the file.</p>
      </section>
      <section>
        <h2>What if my signature must be under 20KB?</h2>
        <p>The Signature resize preset sets the image dimensions to 140 × 60 pixels; it does not set a 20KB file-size limit in the same step. If your form requires both limits, use the signature preset first, then use the <Link href="/resize-image-to-20kb" style={linkStyle}>20KB image resizer</Link> as a separate step. Check the final downloaded file's dimensions and file size again before uploading, because meeting one limit does not automatically guarantee the other.</p>
      </section>
      <section>
        <h2>Does this tool remove the background?</h2>
        <p>No. The current signature preset resizes and center-crops the image to 140 × 60 pixels. It does not remove or replace the background, clean ink marks, or verify whether a form will accept the result.</p>
      </section>
      <section>
        <h2>Is it safe to resize a signature online?</h2>
        <p>Image selection and processing happen locally in your browser. The selected image is not intentionally uploaded to the application's servers. A signature can be sensitive personal information, so use a device and browser you trust, and avoid sharing the original image unnecessarily. Read the <Link href="/privacy-policy" style={linkStyle}>Privacy Policy</Link> for more information.</p>
      </section>
      <section>
        <h2>More free image tools</h2>
        <ul>
          <li><Link href="/passport-photo-resizer" style={linkStyle}>Passport photo resizer</Link></li>
          <li><Link href="/resize-image-to-20kb" style={linkStyle}>Resize an image to 20KB</Link></li>
          <li><Link href="/resize-image-to-50kb" style={linkStyle}>Resize an image to 50KB</Link></li>
          <li><Link href="/resize-image-to-100kb" style={linkStyle}>Resize an image to 100KB</Link></li>
          <li><Link href="/guides" style={linkStyle}>Image resizing guides and FAQs</Link></li>
        </ul>
      </section>
      <section>
        <h2>Frequently asked questions</h2>
        <h3>Q1. Is this signature resizer free?</h3>
        <p>Yes. It is currently free to use and does not require sign-up.</p>
        <h3>Q2. Can I resize my signature to 140 × 60 pixels?</h3>
        <p>Yes. Select the Signature resize tool to use the 140 × 60 pixel starter preset. Confirm the required dimensions for your particular application before submitting.</p>
        <h3>Q3. Can I use the resized signature for every government form?</h3>
        <p>Not necessarily. Each form may have its own image dimensions, file-size and format requirements. Always follow the official instructions.</p>
        <h3>Q4. Does the tool make the signature background transparent?</h3>
        <p>No. It does not remove or replace the background.</p>
        <h3>Q5. Can I resize my signature to 20KB?</h3>
        <p>The signature preset sets dimensions to 140 × 60 pixels, not a guaranteed 20KB file size. If your form requires both limits, use the <Link href="/resize-image-to-20kb" style={linkStyle}>20KB image resizer</Link> after resizing, then verify both the final dimensions and file size.</p>
      </section>
      <p style={{ marginTop: 36 }}><Link href="/?tool=signature#tools" style={linkStyle}>Resize your signature now →</Link></p>
    </main>
  );
}
