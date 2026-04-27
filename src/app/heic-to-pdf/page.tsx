import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["pdf"];

export const metadata = generateConverterMetadata(format);

export default function HeicToPdfPage() {
  return <ConverterPage format={format} />;
}
