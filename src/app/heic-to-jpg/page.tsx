import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["jpg"];

export const metadata = generateConverterMetadata(format);

export default function HeicToJpgPage() {
  return <ConverterPage format={format} />;
}
