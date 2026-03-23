import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center p-4 bg-[#A0F1BD]">
      <h1 className="text-[#2E4F21] font-bold text-2xl">
        Noble Finance
      </h1>

      <div className="flex items-center gap-4">
        <Link
          href="/services"
          className="text-[#2E4F21] hover:underline text-xl"
        >
          Services
        </Link>

        <Link href="/booking">
          <Button className="bg-[#2E4F21] text-white hover:bg-[#243d1a] rounded-2xl p-4 text-lg">
            Book Appointment
          </Button>
        </Link>
      </div>
    </div>
  );
}