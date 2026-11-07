import { cookies } from "next/headers";
import { type trainers } from "@/types/trainers";
import { ImageCardWithModal } from "../ui/imageCardWithModal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { EditableText } from "@/components/editable/editable-text";
import { CardCollection } from "@/components/editable/cards/card-collection";
import { AddCardTile, CardControls, EditOnly } from "@/components/editable/cards/card-controls";
import type { CardItem } from "@/components/editable/cards/schemas";
import { getIsAdmin } from "@/lib/page-content";

const BASE_URL = process.env.BASE_API_URL;

type AdminTrainer = {
  id: number;
  name: { ar?: string; en?: string } | null;
  bio: { ar?: string; en?: string } | null;
  image: string | null;
  order: number | null;
  is_active: boolean;
  created_at: string | null;
};

type Row = trainers & { hidden: boolean; admin?: AdminTrainer };

async function getPublicTrainers(): Promise<trainers[] | null> {
  try {
    const res = await fetch(`${BASE_URL}/api/v1/trainers`, { cache: "no-store" });
    if (!res.ok) return null;
    const data: { data: trainers[] } = await res.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching trainers:", error);
    return null;
  }
}

/** Every trainer, hidden ones included (admin only), in the public order. */
async function getAdminTrainers(): Promise<AdminTrainer[] | null> {
  const token = (await cookies()).get("admin_token");
  if (!token) return null;
  try {
    const res = await fetch(`${BASE_URL}/api/admin/trainers`, {
      headers: { Accept: "application/json", Cookie: `admin_token=${token.value}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const list: AdminTrainer[] = await res.json();
    // Same order as the public list: `order`, then newest first.
    return [...list].sort(
      (a, b) =>
        (a.order ?? 0) - (b.order ?? 0) ||
        String(b.created_at ?? "").localeCompare(String(a.created_at ?? "")),
    );
  } catch (error) {
    console.error("Error fetching admin trainers:", error);
    return null;
  }
}

const slideClass = "md:basis-1/4 lg:basis-1/5 basis-1/2 ";

export default async function Trainers() {
  const isAdmin = await getIsAdmin();
  const adminList = isAdmin ? await getAdminTrainers() : null;
  const editable = adminList !== null;

  let rows: Row[];
  if (adminList) {
    rows = adminList.map((t) => ({
      id: t.id,
      name: t.name?.ar ?? "",
      bio: t.bio?.ar ?? "",
      image: t.image ?? "",
      hidden: !t.is_active,
      admin: t,
    }));
  } else {
    rows = ((await getPublicTrainers()) ?? []).map((t) => ({ ...t, hidden: false }));
  }

  if (rows.length === 0 && !editable) {
    return null;
  }

  const section = (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <EditableText k="home.trainers.title" as="h2" className="text-4xl font-bold text-center mb-12">
          مدربونا
        </EditableText>
        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              direction: "rtl",
            }}
            className="relative w-full max-w-full px-12"
          >
            <CarouselContent>
              {rows.map((trainer) => {
                const card = (
                  <ImageCardWithModal
                    title={trainer.name}
                    images={[trainer.image]}
                    description={trainer.bio}
                    showHeader={false}
                    className="p-0"
                    rounded
                  />
                );
                const slide = (
                  <CarouselItem key={trainer.id} className={slideClass}>
                    {editable ? <CardControls id={trainer.id}>{card}</CardControls> : card}
                  </CarouselItem>
                );
                // Hidden trainers only appear (faded) while editing.
                return trainer.hidden ? <EditOnly key={trainer.id}>{slide}</EditOnly> : slide;
              })}
              {editable && (
                <EditOnly>
                  <CarouselItem className={slideClass}>
                    <AddCardTile />
                  </CarouselItem>
                </EditOnly>
              )}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>
      </div>
    </section>
  );

  if (!editable) return section;

  const items: CardItem[] = rows.map((t) => ({
    id: t.id,
    values: {
      name: t.name,
      bio: t.bio,
      is_active: !t.hidden,
      // Kept as they are: the site is edited in Arabic only.
      name_en: t.admin?.name?.en ?? "",
      bio_en: t.admin?.bio?.en ?? "",
    },
    imageUrl: t.image || undefined,
    hidden: t.hidden,
  }));
  const nextOrder = Math.max(0, ...adminList.map((t) => t.order ?? 0)) + 1;

  return (
    <CardCollection resource="trainers" items={items} createDefaults={{ order: String(nextOrder) }}>
      {rows.every((t) => t.hidden) ? <EditOnly>{section}</EditOnly> : section}
    </CardCollection>
  );
}
