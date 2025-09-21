import { DarkModeToggle } from "@/components/common/dark-mode";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div>
      <Input />
      <Button>Hello</Button>
      <DarkModeToggle />
    </div>
  );
}
