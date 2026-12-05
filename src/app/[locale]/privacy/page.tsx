import { notFound } from "next/navigation";
import { InfoPage } from "@/components/static/InfoPage";
import { isLocale, type Locale } from "@/i18n/locales";

type Props = { params: Promise<{ locale: string }> };

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <InfoPage locale={locale as Locale} title={locale === "zh" ? "隐私" : "Privacy"}>
      <p>本站不提供账号系统，不建立用户画像，也不做重营销追踪。</p>
      <p>{locale === "zh" ? "本站使用 Google Analytics 统计页面访问。" : "This site uses Google Analytics to measure page visits."}</p>
    </InfoPage>
  );
}
