export interface FAQ {
  question: string;
  answer: string;
}

export interface FormatConfig {
  slug: string;
  name: string;
  fullName: string;
  mimeType: string;
  extension: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  heroDescription: string;
  faqs: FAQ[];
  relatedFormats: string[];
}

export const formats: Record<string, FormatConfig> = {
  jpg: {
    slug: "jpg",
    name: "JPG",
    fullName: "JPEG (Joint Photographic Experts Group)",
    mimeType: "image/jpeg",
    extension: ".jpg",
    description:
      "Convert your HEIC images to JPG format — the most widely supported image format across all devices, browsers, and applications. Perfect for sharing photos, uploading to websites, and ensuring maximum compatibility.",
    metaTitle: "HEIC to JPG Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC files to JPG online for free. High-quality HEIC to JPEG conversion with no signup required. Supports batch conversion and Live Photos.",
    heroDescription:
      "Convert HEIC photos from your iPhone to universally compatible JPG format. High quality, fast, and completely free.",
    faqs: [
      {
        question: "How do I convert HEIC to JPG?",
        answer:
          "Simply drag and drop your HEIC file(s) onto the upload area above, adjust the quality slider if needed (default is 92%), then click 'Convert to JPG'. Your converted JPG file will be ready to download in seconds.",
      },
      {
        question: "What is a HEIC file?",
        answer:
          "HEIC (High Efficiency Image Container) is the default photo format used by Apple devices since iOS 11. It offers better compression than JPG while maintaining image quality, but isn't widely supported outside the Apple ecosystem.",
      },
      {
        question: "Will converting HEIC to JPG reduce quality?",
        answer:
          "JPG uses lossy compression, so there is a slight quality reduction. However, at our default quality setting of 92%, the difference is imperceptible to the human eye. You can adjust the quality slider to find your preferred balance between file size and quality.",
      },
      {
        question: "Can I convert multiple HEIC files at once?",
        answer:
          "Yes! You can upload multiple HEIC files simultaneously and convert them all to JPG in one batch. Use the 'Download All as ZIP' button to get all your converted files at once.",
      },
      {
        question: "Is this converter free and safe?",
        answer:
          "Yes, this converter is completely free with no signup required. Your files are processed securely and are never stored on our servers — they are deleted immediately after conversion.",
      },
    ],
    relatedFormats: ["png", "webp", "pdf", "avif"],
  },
  png: {
    slug: "png",
    name: "PNG",
    fullName: "PNG (Portable Network Graphics)",
    mimeType: "image/png",
    extension: ".png",
    description:
      "Convert your HEIC images to PNG format for lossless quality and transparency support. Ideal for graphics, screenshots, and images that need to maintain pixel-perfect quality without compression artifacts.",
    metaTitle: "HEIC to PNG Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC to PNG online for free. Lossless quality conversion with transparency support. No signup, no limits.",
    heroDescription:
      "Convert HEIC to PNG for lossless quality and transparency support. Perfect for graphics and professional use.",
    faqs: [
      {
        question: "How do I convert HEIC to PNG?",
        answer:
          "Upload your HEIC file(s) using drag-and-drop or the file browser, then click 'Convert to PNG'. Your lossless PNG file will be ready to download immediately.",
      },
      {
        question: "Why choose PNG over JPG?",
        answer:
          "PNG uses lossless compression, meaning no quality is lost during conversion. It also supports transparency (alpha channel), making it ideal for graphics, logos, screenshots, and images where pixel-perfect quality matters.",
      },
      {
        question: "Will PNG files be larger than the original HEIC?",
        answer:
          "Yes, PNG files are typically larger than HEIC because PNG uses lossless compression while HEIC uses advanced lossy compression. If file size is a concern and you don't need transparency, consider converting to JPG or WebP instead.",
      },
      {
        question: "Does HEIC to PNG conversion preserve transparency?",
        answer:
          "If your HEIC file contains transparency data, it will be preserved in the PNG output. PNG supports full alpha channel transparency.",
      },
      {
        question: "Can I batch convert multiple HEIC files to PNG?",
        answer:
          "Absolutely! Upload multiple HEIC files at once and convert them all to PNG. Download them individually or as a single ZIP file.",
      },
    ],
    relatedFormats: ["jpg", "webp", "bmp", "tiff"],
  },
  webp: {
    slug: "webp",
    name: "WebP",
    fullName: "WebP (Web Picture format)",
    mimeType: "image/webp",
    extension: ".webp",
    description:
      "Convert HEIC to WebP — Google's modern image format that offers superior compression with excellent quality. WebP files are significantly smaller than JPG or PNG while maintaining comparable visual quality, making them perfect for web use.",
    metaTitle: "HEIC to WebP Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC to WebP for smaller file sizes with great quality. Modern format supported by all browsers. Free online converter.",
    heroDescription:
      "Convert HEIC to WebP for smaller files with excellent quality. The modern format optimized for the web.",
    faqs: [
      {
        question: "What is WebP format?",
        answer:
          "WebP is a modern image format developed by Google that provides superior lossless and lossy compression for images on the web. WebP files are typically 25-34% smaller than comparable JPG files at equivalent quality.",
      },
      {
        question: "Is WebP supported by all browsers?",
        answer:
          "Yes, WebP is now supported by all major modern browsers including Chrome, Firefox, Safari, and Edge. It's the recommended format for web images in 2024+.",
      },
      {
        question: "Can I choose between lossy and lossless WebP?",
        answer:
          "Yes! Use the lossless toggle in the settings panel for pixel-perfect quality (larger files), or use lossy compression with the quality slider for smaller files with minimal quality loss.",
      },
      {
        question: "Why convert HEIC to WebP instead of JPG?",
        answer:
          "WebP offers better compression than JPG, resulting in smaller file sizes at the same visual quality. If your images are destined for the web, WebP is the superior choice.",
      },
      {
        question: "How do I convert HEIC to WebP?",
        answer:
          "Drop your HEIC files in the upload area, optionally adjust quality settings, and click 'Convert to WebP'. Download your optimized WebP files instantly.",
      },
    ],
    relatedFormats: ["jpg", "png", "avif", "gif"],
  },
  pdf: {
    slug: "pdf",
    name: "PDF",
    fullName: "PDF (Portable Document Format)",
    mimeType: "application/pdf",
    extension: ".pdf",
    description:
      "Convert your HEIC images into PDF documents for easy sharing, printing, and archiving. Combine multiple HEIC photos into a single multi-page PDF document, perfect for creating photo albums or document submissions.",
    metaTitle: "HEIC to PDF Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC images to PDF documents online. Create multi-page PDFs from multiple HEIC photos. Free, fast, no signup required.",
    heroDescription:
      "Convert HEIC photos to PDF documents. Create multi-page PDFs for sharing, printing, and archiving.",
    faqs: [
      {
        question: "Can I combine multiple HEIC files into one PDF?",
        answer:
          "Yes! Upload multiple HEIC files and they will be combined into a single multi-page PDF document, with each image on its own page.",
      },
      {
        question: "What page size options are available?",
        answer:
          "You can choose between A4, Letter, or 'Fit to Image' which creates pages that match the exact dimensions of your HEIC photos.",
      },
      {
        question: "Will the image quality be preserved in the PDF?",
        answer:
          "Yes, your HEIC images are embedded in the PDF at high quality. The resulting PDF maintains excellent visual fidelity suitable for printing.",
      },
      {
        question: "How do I convert HEIC to PDF?",
        answer:
          "Upload one or more HEIC files, select your preferred page size, and click 'Convert to PDF'. Your PDF will be ready to download in seconds.",
      },
      {
        question: "Can I open the resulting PDF on any device?",
        answer:
          "Absolutely. PDF is a universal document format supported on virtually every device — computers, phones, tablets, and e-readers.",
      },
    ],
    relatedFormats: ["jpg", "png", "tiff", "bmp"],
  },
  gif: {
    slug: "gif",
    name: "GIF",
    fullName: "GIF (Graphics Interchange Format)",
    mimeType: "image/gif",
    extension: ".gif",
    description:
      "Convert your HEIC images to GIF format for broad compatibility and simple animations. GIF is a legacy format supported everywhere, ideal for simple graphics and when you need universal format support across older systems.",
    metaTitle: "HEIC to GIF Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC to GIF format online for free. Universal compatibility with all devices and platforms. Fast and easy conversion.",
    heroDescription:
      "Convert HEIC to GIF for universal compatibility across all devices and platforms.",
    faqs: [
      {
        question: "Why convert HEIC to GIF?",
        answer:
          "GIF is one of the most universally supported image formats, working on virtually every device and platform ever made. Convert to GIF when you need guaranteed compatibility with legacy systems.",
      },
      {
        question: "Will GIF quality match the original HEIC?",
        answer:
          "GIF is limited to 256 colors, so photographic images will lose some color detail. For photos, JPG or PNG is usually a better choice. GIF works best for simple graphics and illustrations.",
      },
      {
        question: "Can I create animated GIFs from HEIC Live Photos?",
        answer:
          "Currently, this tool converts HEIC to static GIF images. Animated GIF creation from Live Photos is planned for a future update.",
      },
      {
        question: "How do I convert HEIC to GIF?",
        answer:
          "Upload your HEIC file(s) to the converter above and click 'Convert to GIF'. Your converted files will be ready to download immediately.",
      },
      {
        question: "Is there a file size limit?",
        answer:
          "You can upload files up to 50MB each, with a total batch limit of 200MB. This is more than enough for typical HEIC photos.",
      },
    ],
    relatedFormats: ["jpg", "png", "webp", "bmp"],
  },
  bmp: {
    slug: "bmp",
    name: "BMP",
    fullName: "BMP (Bitmap Image File)",
    mimeType: "image/bmp",
    extension: ".bmp",
    description:
      "Convert HEIC images to BMP (Bitmap) format — an uncompressed image format native to Windows. BMP preserves every pixel without any compression, making it suitable for specific software that requires raw bitmap data.",
    metaTitle: "HEIC to BMP Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC to BMP format online. Uncompressed bitmap output for Windows compatibility and specialized software. Free converter.",
    heroDescription:
      "Convert HEIC to BMP for uncompressed bitmap output. Perfect for Windows applications and specialized software.",
    faqs: [
      {
        question: "What is BMP format?",
        answer:
          "BMP (Bitmap) is an uncompressed image format developed by Microsoft. It stores image data pixel by pixel without any compression, resulting in large files but perfect quality preservation.",
      },
      {
        question: "Why would I convert HEIC to BMP?",
        answer:
          "BMP is needed for certain legacy Windows applications, specialized software that requires uncompressed pixel data, and specific printing workflows. For general use, JPG or PNG is usually more practical.",
      },
      {
        question: "Will BMP files be very large?",
        answer:
          "Yes. BMP files are uncompressed, so they are significantly larger than the original HEIC. A 5MB HEIC photo might become a 30-50MB BMP file. Make sure you have sufficient storage space.",
      },
      {
        question: "How do I convert HEIC to BMP?",
        answer:
          "Upload your HEIC file(s), then click 'Convert to BMP'. The conversion happens quickly and your BMP files will be ready to download.",
      },
      {
        question: "Does BMP support transparency?",
        answer:
          "Standard BMP does not support transparency. If you need transparency, consider converting to PNG instead.",
      },
    ],
    relatedFormats: ["png", "tiff", "jpg", "gif"],
  },
  tiff: {
    slug: "tiff",
    name: "TIFF",
    fullName: "TIFF (Tagged Image File Format)",
    mimeType: "image/tiff",
    extension: ".tiff",
    description:
      "Convert HEIC images to TIFF format — the professional standard for print production and archival storage. TIFF supports lossless compression, wide color spaces, and high bit depths, making it ideal for professional photography and publishing.",
    metaTitle: "HEIC to TIFF Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC to TIFF for professional print and archival use. Lossless quality with wide color space support. Free online converter.",
    heroDescription:
      "Convert HEIC to TIFF for professional print production and archival-quality storage.",
    faqs: [
      {
        question: "Why use TIFF format?",
        answer:
          "TIFF is the industry standard for professional printing, publishing, and archival storage. It supports lossless compression, multiple layers, wide color gamuts, and high bit depths (16-bit per channel).",
      },
      {
        question: "Will TIFF preserve full image quality?",
        answer:
          "Yes. TIFF uses lossless compression (or no compression), so every pixel of your original HEIC image is preserved without any quality loss. It's ideal for archival purposes.",
      },
      {
        question: "Are TIFF files large?",
        answer:
          "TIFF files are larger than HEIC due to lossless compression. However, they're smaller than BMP because TIFF supports LZW compression while still being lossless.",
      },
      {
        question: "How do I convert HEIC to TIFF?",
        answer:
          "Upload your HEIC files above and click 'Convert to TIFF'. The conversion is processed server-side to ensure full TIFF compatibility, and your files will be ready to download shortly.",
      },
      {
        question: "What software can open TIFF files?",
        answer:
          "TIFF is supported by virtually all professional image editors including Adobe Photoshop, Lightroom, GIMP, Affinity Photo, and most operating system image viewers.",
      },
    ],
    relatedFormats: ["png", "bmp", "pdf", "jpg"],
  },
  svg: {
    slug: "svg",
    name: "SVG",
    fullName: "SVG (Scalable Vector Graphics)",
    mimeType: "image/svg+xml",
    extension: ".svg",
    description:
      "Convert HEIC images to SVG vector format through image tracing. This converts your raster photo into scalable vector paths — useful for creating stylized illustrations, logos from photos, or artwork that needs to scale to any size without pixelation.",
    metaTitle: "HEIC to SVG Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC to SVG vector format via image tracing. Create scalable vector graphics from photos. Free online converter.",
    heroDescription:
      "Convert HEIC photos to scalable SVG vector graphics through intelligent image tracing.",
    faqs: [
      {
        question: "How does HEIC to SVG conversion work?",
        answer:
          "Since HEIC is a raster (pixel-based) format and SVG is a vector format, the conversion uses image tracing algorithms to convert pixel data into vector paths. The result is a stylized version of your image, not a pixel-perfect copy.",
      },
      {
        question: "Will the SVG look exactly like my photo?",
        answer:
          "No — converting a photograph to SVG produces a traced, stylized version. It works best for images with clear shapes, high contrast, or simple compositions. Complex photographs will be simplified.",
      },
      {
        question: "What are the benefits of SVG?",
        answer:
          "SVG files scale to any size without quality loss, have tiny file sizes for simple graphics, can be edited in vector editors like Illustrator or Inkscape, and can be embedded directly in web pages.",
      },
      {
        question: "How do I convert HEIC to SVG?",
        answer:
          "Upload your HEIC file above and click 'Convert to SVG'. The image tracing is processed server-side and your SVG will be ready to download in a few seconds.",
      },
      {
        question: "When should I NOT use SVG?",
        answer:
          "SVG is not suitable for photographic content where you need realistic detail. For photos, use JPG, PNG, or WebP instead. SVG works best when you want a stylized or illustrated look.",
      },
    ],
    relatedFormats: ["png", "jpg", "webp", "ico"],
  },
  avif: {
    slug: "avif",
    name: "AVIF",
    fullName: "AVIF (AV1 Image File Format)",
    mimeType: "image/avif",
    extension: ".avif",
    description:
      "Convert HEIC to AVIF — the next-generation image format based on the AV1 video codec. AVIF offers even better compression than WebP and HEIC, with excellent quality at very small file sizes. It's the future of web images.",
    metaTitle: "HEIC to AVIF Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC to AVIF for the best compression available. Smaller than WebP with excellent quality. Free online converter.",
    heroDescription:
      "Convert HEIC to AVIF — the most efficient image format available. Smaller files, excellent quality.",
    faqs: [
      {
        question: "What is AVIF?",
        answer:
          "AVIF is a next-generation image format based on the AV1 video codec, developed by the Alliance for Open Media. It offers approximately 50% better compression than JPEG and 20% better than WebP at equivalent quality levels.",
      },
      {
        question: "Is AVIF supported by browsers?",
        answer:
          "AVIF is supported by Chrome, Firefox, Safari (since version 16.4), and Edge. Browser support is growing rapidly and covers the vast majority of web users in 2024+.",
      },
      {
        question: "Why convert HEIC to AVIF?",
        answer:
          "AVIF offers even better compression than HEIC in many cases, with open-source encoding. It's ideal for web use where you want the smallest possible file size without sacrificing visual quality.",
      },
      {
        question: "How do I convert HEIC to AVIF?",
        answer:
          "Upload your HEIC file(s) above and click 'Convert to AVIF'. The conversion produces highly optimized AVIF files ready for web use.",
      },
      {
        question: "AVIF vs WebP — which is better?",
        answer:
          "AVIF generally achieves better compression than WebP, especially for photographic content. However, WebP has broader legacy browser support. For modern websites, AVIF is the superior choice.",
      },
    ],
    relatedFormats: ["webp", "jpg", "png", "gif"],
  },
  ico: {
    slug: "ico",
    name: "ICO",
    fullName: "ICO (Windows Icon format)",
    mimeType: "image/x-icon",
    extension: ".ico",
    description:
      "Convert HEIC images to ICO format for use as Windows icons, website favicons, and application icons. The converter creates multi-resolution ICO files containing 16x16, 32x32, 48x48, and 256x256 pixel versions.",
    metaTitle: "HEIC to ICO Converter — Free Online | HEICConvert",
    metaDescription:
      "Convert HEIC to ICO for favicons and Windows icons. Multi-resolution output (16px to 256px). Free online converter.",
    heroDescription:
      "Convert HEIC photos to ICO icon files. Create favicons and Windows icons with multiple resolutions.",
    faqs: [
      {
        question: "What sizes are included in the ICO file?",
        answer:
          "The converter creates a multi-resolution ICO file containing 16x16, 32x32, 48x48, and 256x256 pixel versions. This covers all common use cases from tiny favicons to large Windows desktop icons.",
      },
      {
        question: "Can I use the ICO as a website favicon?",
        answer:
          "Yes! ICO is the traditional favicon format supported by all browsers. Simply rename the output to 'favicon.ico' and place it in your website's root directory.",
      },
      {
        question: "How does the conversion handle non-square images?",
        answer:
          "Non-square HEIC images are center-cropped to a square before generating the ICO. For best results, crop your HEIC image to a square before converting.",
      },
      {
        question: "How do I convert HEIC to ICO?",
        answer:
          "Upload your HEIC file above and click 'Convert to ICO'. The server processes your image into a multi-resolution ICO file ready for download.",
      },
      {
        question: "Should I use ICO or PNG for my favicon?",
        answer:
          "Modern browsers support PNG favicons, but ICO remains the most universally compatible choice. ICO also supports multiple resolutions in a single file, which PNG does not.",
      },
    ],
    relatedFormats: ["png", "svg", "jpg", "bmp"],
  },
};

export const formatList = Object.values(formats);
export const formatSlugs = Object.keys(formats);
