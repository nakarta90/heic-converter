import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["webp"];

export const metadata = generateConverterMetadata(format);

export default function HeicToWebpPage() {
  return <ConverterPage format={format} />;
}
