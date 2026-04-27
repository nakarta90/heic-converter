import { NextRequest, NextResponse } from "next/server";

const CONVERTAPI_TOKEN = process.env.CONVERTAPI_TOKEN || "";

// Map our format slugs to ConvertAPI format names
const FORMAT_MAP: Record<string, string> = {
  jpg: "jpg",
  png: "png",
  webp: "webp",
  pdf: "pdf",
  gif: "gif",
  bmp: "bmp",
  tiff: "tiff",
  svg: "svg",
  avif: "avif",
  ico: "ico",
};

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const format = formData.get("format") as string | null;
    const quality = formData.get("quality") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!format || !FORMAT_MAP[format]) {
      return NextResponse.json({ error: "Invalid format" }, { status: 400 });
    }

    const targetFormat = FORMAT_MAP[format];

    // Build form data for ConvertAPI
    const apiForm = new FormData();
    apiForm.append("File", file);

    // Add quality parameter if applicable
    if (quality && ["jpg", "webp"].includes(format)) {
      apiForm.append("ImageQuality", quality);
    }

    // Call ConvertAPI v2
    const apiUrl = `https://v2.convertapi.com/convert/heic/to/${targetFormat}`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${CONVERTAPI_TOKEN}`,
      },
      body: apiForm,
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("ConvertAPI error:", response.status, errorBody);
      return NextResponse.json(
        { error: "Conversion failed. Please try again." },
        { status: 500 }
      );
    }

    const result = await response.json();

    // ConvertAPI returns files in result.Files array with FileData (base64)
    if (!result.Files || result.Files.length === 0) {
      return NextResponse.json({ error: "No output file received" }, { status: 500 });
    }

    const outputFile = result.Files[0];
    const fileBuffer = Buffer.from(outputFile.FileData, "base64");

    // Determine content type
    const contentTypes: Record<string, string> = {
      jpg: "image/jpeg",
      png: "image/png",
      webp: "image/webp",
      pdf: "application/pdf",
      gif: "image/gif",
      bmp: "image/bmp",
      tiff: "image/tiff",
      svg: "image/svg+xml",
      avif: "image/avif",
      ico: "image/x-icon",
    };

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": contentTypes[format] || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${outputFile.FileName}"`,
      },
    });
  } catch (error: any) {
    console.error("Conversion error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};
