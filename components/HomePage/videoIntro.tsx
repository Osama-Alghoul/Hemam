import LazyYouTubeVideo from "./YTimport";
import { getVideo } from "@/lib/api";
import { EditableText } from "@/components/editable/editable-text";

function getYouTubeId(url: string) {
  if (!url) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
    return url;
  }
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export default async function VideoIntro() {
  let videoId = "26OneP-GMn8"; // fallback default video ID

  try {
    const res = await getVideo();
    if (res && res.success && res.data?.video_url) {
      const extractedId = getYouTubeId(res.data.video_url);
      if (extractedId) {
        videoId = extractedId;
      }
    }
  } catch (error) {
    console.error("Failed to load video in VideoIntro:", error);
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <EditableText k="home.video.title" as="h2" className="text-4xl font-bold text-center mb-4">
            تعرف على همم
          </EditableText>
          <EditableText k="home.video.subtitle" as="p" className="text-center text-muted-foreground mb-8 text-lg">
            شاهد رحلتنا في بناء جيل واعٍ ومتميز
          </EditableText>
          <div className="aspect-video bg-card rounded-3xl shadow-lg overflow-hidden">
            <LazyYouTubeVideo videoId={videoId} />
          </div>
        </div>
      </div>
    </section>
  );
}
