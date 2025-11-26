import { ArrowLeft, Calendar, MapPin, UserCircle2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Activity } from "react";
import { Button } from "./button";

export default function ModalCardDetails({
  target,
  gender,
  location,
  formattedDate,
  id,
}: {
  target?: string;
  gender?: string;
  location?: string;
  formattedDate?: string;
  id?: number;
}) {
  return (
    <div className="flex flex-col gap-3">
      <Activity mode={target ? "visible" : "hidden"}>
        <div className="flex items-center gap-3 text-muted-foreground pt-5">
          <UserCircle2Icon className="h-5 w-5 text-primary" />
          <span>{target}</span>
        </div>
      </Activity>

      <Activity mode={gender ? "visible" : "hidden"}>
        <div className="flex items-center gap-3 text-muted-foreground">
          {(() => {
            switch (gender) {
              case "male":
                return (
                  <>
                    <Image
                      src={"/camps/male.svg"}
                      alt="gender"
                      width={20}
                      height={20}
                    />
                    <span>ذكور فقط</span>
                  </>
                );
              case "female":
                return (
                  <>
                    <Image
                      src={"/camps/female.svg"}
                      alt="gender"
                      width={20}
                      height={20}
                    />
                    <span>إناث فقط</span>
                  </>
                );
              case "male-female":
                return (
                  <>
                    <Image
                      src={"/camps/male-female.svg"}
                      alt="gender"
                      width={20}
                      height={20}
                    />
                    <span>ذكور و إناث (دون اختلاط)</span>
                  </>
                );
              default:
                return null;
            }
          })()}
        </div>
      </Activity>

      <Activity mode={location ? "visible" : "hidden"}>
        <div className="flex items-center gap-3 text-muted-foreground">
          <MapPin className="h-5 w-5 text-primary" />
          <span>{location}</span>
        </div>
      </Activity>

      <Activity mode={formattedDate ? "visible" : "hidden"}>
        <div className="flex items-center gap-3 text-muted-foreground">
          <Calendar className="h-5 w-5 text-primary" />
          <span>{formattedDate}</span>
        </div>
      </Activity>
      <Activity
        mode={
          target || gender || location || formattedDate ? "visible" : "hidden"
        }
      >
        <Link href={`/camps/open/${id}`} className="text-primary self-end">
          <Button>
            المزيد
            <ArrowLeft />
          </Button>
        </Link>
      </Activity>
    </div>
  );
}
