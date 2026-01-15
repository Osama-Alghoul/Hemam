import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `الخبر رقم ${id} - مركز همم`,
  };
}

export default async function News({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsData = await params;
  return (
    <section className="py-20">
      <h2 className="text-4xl font-bold mb-12 text-center">أخبارنا</h2>
      <div className="container mx-auto px-4 flex gap-12 flex-col md:flex-row">
        <Image
          src="/logo.png"
          alt="logo"
          width={100}
          height={100}
          className="w-1/3"
        />
        <div className="w-2/3">
          <h3 className="text-4xl font-bold mb-12">
            الخبر رقم {paramsData.id}
          </h3>
          <p className="text-lg">
            تفاصيل الخبر Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Ducimus nobis corporis quae numquam ipsa veritatis eius
            accusamus laboriosam veniam animi beatae optio eos eaque, aspernatur
            nisi cupiditate incidunt quasi illum?
          </p>
          <Button className="mt-12">
            الزر الاختياري الي بيحدد الادمن النص تبعه والرابط تبعه كمان
          </Button>
        </div>
      </div>
    </section>
  );
}
