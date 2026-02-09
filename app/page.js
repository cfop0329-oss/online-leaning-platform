import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
    <div> 
      <h2>Hello Wotld</h2>
      <Button>Hello World</Button>
      <UserButton></UserButton>
    </div>
  );
}
