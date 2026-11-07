import { EditableText } from "./editable-text";

/**
 * The coloured banner at the top of inner pages (same look as
 * components/ui/heroBanner.tsx, which stays plain because client pages use
 * it too), with both texts editable in place: page.<k>.title / .subtitle in
 * hemam-backend/config/page_content.php.
 */
export default function EditableHeroBanner({
  k,
  title,
  subtitle,
}: {
  k: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="py-16 bg-linear-to-br from-accent via-secondary to-primary text-white">
      <div className="container mx-auto px-4 text-center">
        <EditableText k={`page.${k}.title`} as="h1" className="md:text-5xl text-4xl font-bold mb-4">
          {title}
        </EditableText>
        <EditableText
          k={`page.${k}.subtitle`}
          as="p"
          className="md:text-xl text-lg text-balance max-w-2xl mx-auto opacity-95"
        >
          {subtitle.trim()}
        </EditableText>
      </div>
    </section>
  );
}
