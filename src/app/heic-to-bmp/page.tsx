import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["bmp"];

export const metadata = generateConverterMetadata(format);

export default function HeicToBmpPage() {
  return <ConverterPage format={format} />;
}
