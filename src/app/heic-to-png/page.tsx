import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["png"];

export const metadata = generateConverterMetadata(format);

export default function HeicToPngPage() {
  return <ConverterPage format={format} />;
}
