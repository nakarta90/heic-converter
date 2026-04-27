import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["ico"];

export const metadata = generateConverterMetadata(format);

export default function HeicToIcoPage() {
  return <ConverterPage format={format} />;
}
