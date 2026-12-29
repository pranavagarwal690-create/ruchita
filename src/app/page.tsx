import { Template1ClassicDoor } from "@/components/templates/template-1/Template1ClassicDoor";
import { WEDDING_DATA } from "@/lib/wedding-data";

export default function HomePage() {
  return <Template1ClassicDoor wedding={WEDDING_DATA} />;
}
