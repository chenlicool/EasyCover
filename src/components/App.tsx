export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <header className="border-b border-[var(--color-border)]">
        <div className="mx-auto flex w-[92%] items-center justify-between py-[var(--spacing-m)]">
          <div className="flex items-center gap-[var(--spacing-s)]">
            <span className="inline-flex items-center rounded-[var(--radius-main)] bg-[var(--color-muted)] px-[var(--spacing-s)] py-[var(--spacing-xs)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)] text-[var(--color-muted-foreground)]">
              Design Tokens 已接入
            </span>
            <span className="text-[length:var(--font-size-body-m)] leading-[var(--line-height-body-m)] tracking-[var(--letter-spacing-body-m)] font-semibold">
              EasyCover
            </span>
          </div>
          <div className="flex items-center gap-[var(--spacing-s)]">
            <button className="rounded-[var(--radius-main)] border border-[var(--color-border)] bg-[var(--color-background)] px-[var(--spacing-m)] py-[var(--spacing-xs)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)] text-[var(--color-foreground)]">
              风格包
            </button>
            <button className="rounded-[var(--radius-main)] bg-[var(--color-primary)] px-[var(--spacing-m)] py-[var(--spacing-xs)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)] text-[var(--color-background)] shadow-[var(--shadow-sm)]">
              导出
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-[92%] py-[var(--spacing-l)]">
        <div className="grid grid-cols-[22%_1fr_22%] gap-[var(--spacing-l)]">
          <aside className="rounded-[var(--radius-main)] border border-[var(--color-border)] bg-[var(--color-muted)] p-[var(--spacing-m)]">
            <h2 className="text-[length:var(--font-size-body-m)] leading-[var(--line-height-body-m)] tracking-[var(--letter-spacing-body-m)] font-semibold">
              图层与素材
            </h2>
            <div className="mt-[var(--spacing-m)] space-y-[var(--spacing-s)]">
              <div className="rounded-[var(--radius-sm)] bg-[var(--color-background)] px-[var(--spacing-s)] py-[var(--spacing-s)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                背景层
              </div>
              <div className="rounded-[var(--radius-sm)] bg-[var(--color-background)] px-[var(--spacing-s)] py-[var(--spacing-s)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                形状图标层
              </div>
              <div className="rounded-[var(--radius-sm)] bg-[var(--color-background)] px-[var(--spacing-s)] py-[var(--spacing-s)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                线性图标层
              </div>
              <div className="rounded-[var(--radius-sm)] bg-[var(--color-background)] px-[var(--spacing-s)] py-[var(--spacing-s)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                文字层
              </div>
              <div className="rounded-[var(--radius-sm)] bg-[var(--color-background)] px-[var(--spacing-s)] py-[var(--spacing-s)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                效果层
              </div>
            </div>

            <div className="mt-[var(--spacing-l)]">
              <h3 className="text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)] text-[var(--color-muted-foreground)]">
                素材
              </h3>
              <div className="mt-[var(--spacing-s)] grid grid-cols-2 gap-[var(--spacing-s)]">
                <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] px-[var(--spacing-s)] py-[var(--spacing-s)] text-center text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                  Remix 图标
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] px-[var(--spacing-s)] py-[var(--spacing-s)] text-center text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                  纹理素材
                </div>
              </div>
            </div>
          </aside>

          <section className="flex flex-col gap-[var(--spacing-m)]">
            <div className="rounded-[var(--radius-main)] border border-[var(--color-border)] bg-[var(--color-muted)] p-[var(--spacing-m)]">
              <div className="flex items-center justify-between">
                <div className="text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)] text-[var(--color-muted-foreground)]">
                  画布
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-background)] px-[var(--spacing-s)] py-[var(--spacing-xs)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                  比例 5:2
                </div>
              </div>
              <div className="mt-[var(--spacing-m)] w-full overflow-hidden rounded-[var(--radius-main)] border border-[var(--color-border)] bg-[var(--color-background)]">
                <div className="aspect-[5/2] w-full bg-[var(--color-background)]" />
              </div>
            </div>

            <div className="rounded-[var(--radius-main)] border border-[var(--color-border)] bg-[var(--color-background)] p-[var(--spacing-m)]">
              <h3 className="text-[length:var(--font-size-body-m)] leading-[var(--line-height-body-m)] tracking-[var(--letter-spacing-body-m)] font-semibold">
                快捷操作
              </h3>
              <div className="mt-[var(--spacing-m)] grid grid-cols-2 gap-[var(--spacing-s)]">
                <button className="rounded-[var(--radius-main)] bg-[var(--color-primary)] px-[var(--spacing-m)] py-[var(--spacing-s)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)] text-[var(--color-background)] shadow-[var(--shadow-sm)]">
                  应用风格包
                </button>
                <button className="rounded-[var(--radius-main)] border border-[var(--color-border)] bg-[var(--color-background)] px-[var(--spacing-m)] py-[var(--spacing-s)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                  预览导出
                </button>
              </div>
            </div>
          </section>

          <aside className="rounded-[var(--radius-main)] border border-[var(--color-border)] bg-[var(--color-muted)] p-[var(--spacing-m)]">
            <h2 className="text-[length:var(--font-size-body-m)] leading-[var(--line-height-body-m)] tracking-[var(--letter-spacing-body-m)] font-semibold">
              属性面板
            </h2>
            <div className="mt-[var(--spacing-m)] space-y-[var(--spacing-m)]">
              <div className="rounded-[var(--radius-sm)] bg-[var(--color-background)] p-[var(--spacing-s)]">
                <div className="text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)] text-[var(--color-muted-foreground)]">
                  当前层：背景层
                </div>
              </div>
              <div className="rounded-[var(--radius-sm)] bg-[var(--color-background)] p-[var(--spacing-s)]">
                <div className="text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                  颜色、纹理与透明度参数
                </div>
              </div>
              <div className="rounded-[var(--radius-sm)] bg-[var(--color-background)] p-[var(--spacing-s)]">
                <div className="text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] tracking-[var(--letter-spacing-body-s)]">
                  抖动、故障与噪点参数
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
