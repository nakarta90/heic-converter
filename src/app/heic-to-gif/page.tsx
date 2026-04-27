import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["gif"];

export const metadata = generateConverterMetadata(format);

export default function HeicToGifPage() {
  return <ConverterPage format={format} />;
}
