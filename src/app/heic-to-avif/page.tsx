import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["avif"];

export const metadata = generateConverterMetadata(format);

export default function HeicToAvifPage() {
  return <ConverterPage format={format} />;
}
