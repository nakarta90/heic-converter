import { formats } from "@/lib/formats";
import { generateConverterMetadata } from "@/lib/seo";
import ConverterPage from "@/components/ConverterPage";

const format = formats["tiff"];

export const metadata = generateConverterMetadata(format);

export default function HeicToTiffPage() {
  return <ConverterPage format={format} />;
}
