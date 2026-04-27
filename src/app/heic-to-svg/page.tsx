import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["svg"];

export const metadata = generateConverterMetadata(format);

export default function HeicToSvgPage() {
  return <ConverterPage format={format} />;
}
