import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart } from "lucide-react";
import Breadcrumb from "@/components/ui/breadcrumb";
import EditableHeroBanner from "@/components/editable/editable-hero-banner";
import { Metadata } from "next";
import { GoalsGuestResponse } from "@/types/golas";
import { EditableText } from "@/components/editable/editable-text";
import { CardCollection } from "@/components/editable/cards/card-collection";
import {
  AddCardTile,
  CardControls,
  EditOnly,
  ViewOnly,
} from "@/components/editable/cards/card-controls";
import type { CardItem } from "@/components/editable/cards/schemas";
import { getIsAdmin } from "@/lib/page-content";

const API_BASE = process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

/** The goals list (backend `goals` table), or null when the request fails. */
async function getGoals(): Promise<GoalsGuestResponse["data"] | null> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/goals`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) return null;
    const json: GoalsGuestResponse = await response.json();
    return json?.data ?? [];
  } catch (error) {
    console.error("Error fetching about sections:", error);
    return null;
  }
}

/** Shown when the goals list is empty or can't be loaded. */
const FALLBACK_GOALS = [
  "دعمُ الشبابِ بالمهارات والإمكانيات المستطاع تقديمها وتوجيه الإنفعالات السلوكية لتمكينهم من تجاوز الأخطار التي تحيطُ بهم.",
  "بناءُ الإنسان بناءً متكاملًا يساهم في تحقيقِ نهضةِ مجتمعية وبناء حضارة سامية.",
  "إعدادُ الفرد واكتشاف مواهبه وبناء شخصيةٍ شامخةٍ ذات إرادة قوية وتزويده بالمهارات الذاتيةِ التي تساعده على الإبداع.",
  "إنشاء شبكة من العلاقات الإجتماعية والتواصل بين الشبابِ المقدسي الطموح.",
];

export const metadata: Metadata = {
  title: "من نحن - مركز همم",
  description: "تعرف على مركز همم ورؤيته ورسالته",
};

const PILLARS = [
  {
    k: "vision",
    Icon: Target,
    title: "رؤيتنا",
    text: "أن نكون الخيار الأول في تطوير الشباب وبناء جيل واعٍ ومتميز",
  },
  {
    k: "mission",
    Icon: Eye,
    title: "رسالتنا",
    text: "تقديم برامج نوعية تساهم في بناء قدرات الشباب وتطوير مهاراتهم",
  },
  {
    k: "values",
    Icon: Heart,
    title: "قيمنا",
    text: "التميز، الإبداع، المسؤولية، الشراكة، والتطوير المستمر",
  },
];

function GoalRow({ index, text }: { index: number; text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-6 h-6 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0 mt-0.5">
        <span className="text-white text-sm font-bold">{index + 1}</span>
      </div>
      <p className="text-lg text-muted-foreground">{text}</p>
    </div>
  );
}

export default async function AboutPage() {
  const [goals, isAdmin] = await Promise.all([getGoals(), getIsAdmin()]);

  // Editing needs the real list; with the fallback it's read-only.
  const editable = isAdmin && goals !== null;
  const hasGoals = Boolean(goals && goals.length > 0);

  const fallbackRows = FALLBACK_GOALS.map((text, index) => (
    <GoalRow key={text} index={index} text={text.trim()} />
  ));

  let goalRows: React.ReactNode;
  if (!editable) {
    goalRows = hasGoals
      ? goals!.map((goal, index) => <GoalRow key={goal.id} index={index} text={goal.text} />)
      : fallbackRows;
  } else {
    const rows = goals!.map((goal, index) => (
      <CardControls key={goal.id} id={goal.id} toolbar="side" className="rounded-xl">
        <GoalRow index={index} text={goal.text} />
      </CardControls>
    ));
    goalRows = (
      <>
        {hasGoals ? rows : <ViewOnly>{fallbackRows}</ViewOnly>}
        <EditOnly>
          <AddCardTile className="min-h-0 [&>button]:min-h-16" />
        </EditOnly>
      </>
    );
  }

  const items: CardItem[] = (goals ?? []).map((goal) => ({
    id: goal.id,
    values: { text: goal.text },
  }));

  const goalsList = <div className="space-y-4">{goalRows}</div>;

  return (
    <>
      <EditableHeroBanner
        k="about" title="عن همم" subtitle=" جيل يسمو وأحلام تشرق" />
      <Breadcrumb
        items={[
          { label: "الصفحة الرئيسية", path: "/" },
          { label: "عن همم", path: "/about" },
        ]}
      />

      {/* About Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* خاطرة التأسيس */}
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <EditableText k="about.story.title" as="h2" className="text-3xl font-bold mb-6">
                  خاطرة التأسيس
                </EditableText>
                <EditableText
                  k="about.story.p1"
                  as="p"
                  className="text-lg text-muted-foreground leading-relaxed mb-4"
                >
                  من بين ركام العتمةِ ينبثقُ النور، ومن وحيِ الألمِ يُشرق الأمل. بدأت مسيرةُ وفكرة هِمم في التأسيس في أواخر عام 2018 بشهر 11 خاصةً لإقامةِ مُلتقىً شبابيٍ يرفعُ من كفاءةِ الشباب ويهتم برعايةِ الموهوبين وبناء الشخصيات القيادية الفعّالة التي يُرى ثمرها وخيرها في المجتمعات، في ظلِّ الظروفِ التي نعيشها في بيت المقدس ونُدرة المؤسسات التي تُعنى بهذا الشأن، دون انتماءٍ لأي حزبٍ أو لونٍ سياسيٍ فاتحةً أبوابها لجميع شبابِ ورواد القدس.
                </EditableText>
                <EditableText
                  k="about.story.p2"
                  as="p"
                  className="text-lg text-muted-foreground leading-relaxed"
                >
                  نؤمن بأن الشباب هم ركيزة المستقبل وأن الاستثمار فيهم هو الطريق لبناء مجتمع واعٍ ومتطور.
                </EditableText>
              </CardContent>
            </Card>

            {/* Grid Sections */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PILLARS.map(({ k, Icon, title, text }) => (
                <Card key={k} className="rounded-3xl">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-linear-to-br from-accent to-primary flex items-center justify-center">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <EditableText k={`about.${k}.title`} as="h3" className="text-xl font-bold mb-3">
                      {title}
                    </EditableText>
                    <EditableText k={`about.${k}.text`} as="p" className="text-muted-foreground leading-relaxed">
                      {text}
                    </EditableText>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* أهدافنا */}
            <Card className="rounded-3xl">
              <CardContent className="p-8">
                <EditableText k="about.goals.title" as="h2" className="text-3xl font-bold mb-6">
                  أهدافنا
                </EditableText>
                {editable ? (
                  <CardCollection resource="aboutGoals" items={items}>
                    {goalsList}
                  </CardCollection>
                ) : (
                  goalsList
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
