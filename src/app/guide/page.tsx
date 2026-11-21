import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "使用指南 · 拾卡",
  description: "了解如何打开和阅读 Anki 卡包、导出图片与音频，以及在卡面显示不完整时查看原始字段。",
};

export default function Guide() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-8 sm:py-12">
      <Button variant="outline" size="sm" asChild>
        <Link href="/"><ArrowLeft />返回卡包浏览器</Link>
      </Button>
      <h1 className="mt-8 mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">使用指南</h1>
      <Separator />
      <article className="mt-8 space-y-8 text-base leading-7 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold">
        <section>
          <h2>怎样打开和阅读卡包？</h2>
          <p>把 .apkg、.colpkg 或 .anki2 文件拖到首页，或点击「选择卡包」。手边没有文件，可以先「打开示例」。</p>
          <p className="mt-2">打开后，输入关键词搜索，或按牌组和标签筛选。点选一张卡片，再点「查看答案」翻到背面。</p>
        </section>
        <section>
          <h2>怎样导出带图片和音频的卡包？</h2>
          <ol className="list-decimal space-y-1 ps-6">
            <li>在 Anki 桌面版打开「文件」菜单，选择「导出」。</li>
            <li>选择 .apkg 格式和要导出的牌组，勾选「包含媒体」，再导出文件。</li>
          </ol>
          <p className="mt-3">单独的 .anki2 文件只有数据库，图片和音频需要随卡包一起导出。如果卡包超过 256 MB，请按牌组分开导出。</p>
        </section>
        <section>
          <h2>为什么卡面和 Anki 里不一样？</h2>
          <p>拾卡会显示卡包自带的样式和媒体，但不会运行模板脚本或加载外部资源。如果图片遮挡等效果显示不完整，可以切到「字段」查看笔记的原始内容。</p>
        </section>
        <section>
          <h2>刷新后怎样继续阅读？</h2>
          <p>重新选择或拖入原文件，再找到上次读的卡片。拾卡只在本地读取卡包，刷新或关闭页面后不会保留阅读位置。</p>
        </section>
      </article>
    </main>
  );
}
