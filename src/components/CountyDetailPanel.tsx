import { memo } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Feather,
  History,
  Lock,
  LockOpen,
  MapPin,
  Maximize2,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  getCountyHistoricalLineage,
  type HistoricalEraId,
} from '../data/historicalMeta';
import {
  ARCHIVE_IMAGE_MAP,
  COUNTY_INDIGENOUS_PROFILES,
  getArchiveImageThumbSrc,
  getCountyIndigenousImages,
  preloadArchiveImage,
  type IndigenousArchiveImage,
} from '../data/indigenousHistory';
import { TAIWAN_COUNTIES, type CountyProfile } from '../data/taiwanCounties';
import { adaptAccentColor, hexWithAlpha } from '../utils/themeColors';
import { SpecialtyIcon } from './SpecialtyIcon';
import { StampBadge } from './StampBadge';

interface CountyDetailPanelProps {
  activeCounty: CountyProfile | null;
  isLocked: boolean;
  isPreviewOverLock: boolean;
  onUnlock: () => void;
  onSelectCounty: (countyId: string) => void;
  onHoverCounty: (countyId: string | null) => void;
  onRandomExplore: () => void;
  onStepCounty: (direction: 'prev' | 'next') => void;
  onJumpToHistoricalEra: (eraId: HistoricalEraId, regionId: string) => void;
  onOpenLightbox: (imageId: string, contextImages: IndigenousArchiveImage[]) => void;
  onPrefetchHistorical?: () => void;
  onPrefetchLightbox?: () => void;
}

const FEATURED_PICKS = ['taipei', 'tainan', 'hualien', 'kinmen'];
const FEATURED_COUNTIES = FEATURED_PICKS.map((id) =>
  TAIWAN_COUNTIES.find((c) => c.id === id)
).filter((c): c is CountyProfile => Boolean(c));

const REGION_SUMMARY = [
  { label: '北部山海', count: '7 縣市', desc: '茶霧、雨港、風城與陂塘' },
  { label: '中部平原', count: '5 縣市', desc: '糕餅、烏龍茶、陶藝與糧倉' },
  { label: '南部古都', count: '5 縣市', desc: '府城小吃、熱帶鮮果與黑鮪魚' },
  { label: '東部縱谷', count: '2 縣市', desc: '大理石峽谷、好米與紅烏龍' },
  { label: '離島群嶼', count: '3 縣市', desc: '玄武岩、高粱酒與藍眼淚' },
];

export const CountyDetailPanel = memo(function CountyDetailPanel({
  activeCounty,
  isLocked,
  isPreviewOverLock,
  onUnlock,
  onSelectCounty,
  onHoverCounty,
  onRandomExplore,
  onStepCounty,
  onJumpToHistoricalEra,
  onOpenLightbox,
  onPrefetchHistorical,
  onPrefetchLightbox,
}: CountyDetailPanelProps) {
  const { theme } = useTheme();

  const adaptedAccent = activeCounty
    ? adaptAccentColor(activeCounty.accentColor, theme)
    : undefined;

  const historicalLineage = activeCounty ? getCountyHistoricalLineage(activeCounty.id) : [];
  const indigenousProfile = activeCounty ? COUNTY_INDIGENOUS_PROFILES[activeCounty.id] : undefined;
  const countyArchiveImages = activeCounty
    ? (() => {
        const direct = getCountyIndigenousImages(activeCounty.id);
        if (direct.length > 0) return direct;
        return (indigenousProfile?.featuredImageIds ?? [])
          .map((id) => ARCHIVE_IMAGE_MAP[id])
          .filter((img): img is IndigenousArchiveImage => Boolean(img));
      })()
    : [];

  return (
    <aside
      aria-label="縣市特色與特產詳情"
      className="flex flex-col rounded-xl border border-line bg-surface p-5 shadow-editorial-md sm:p-7"
    >
      <AnimatePresence mode="wait">
        {activeCounty && adaptedAccent ? (
          <m.div
            key={activeCounty.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex h-full flex-col"
          >
            {/* Top Status & Stepper Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3.5">
              <div className="flex items-center gap-2">
                {isLocked ? (
                  <button
                    type="button"
                    onClick={onUnlock}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/15"
                  >
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>已鎖定 · 點此解除</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                    <LockOpen className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {isPreviewOverLock ? '即時切換預覽' : '即時預覽 · 點擊地圖可鎖定'}
                    </span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onStepCounty('prev')}
                  aria-label="上一個縣市"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface-subtle text-fg transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onStepCounty('next')}
                  aria-label="下一個縣市"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface-subtle text-fg transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* County Editorial Masthead */}
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: adaptedAccent }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium tracking-[0.12em] text-fg-muted">
                    {activeCounty.regionLabel}
                  </span>
                </div>
                <h2 className="mt-1.5 font-serif-editorial text-3xl font-bold tracking-[0.04em] text-fg sm:text-[2.1rem]">
                  {activeCounty.displayName}
                </h2>
                <p className="font-display-en text-base italic tracking-[0.06em] text-fg-muted">
                  {activeCounty.englishName}
                </p>
              </div>

              <StampBadge
                text={activeCounty.stampText}
                color={adaptedAccent}
                size="md"
              />
            </div>

            {/* Tagline Quote */}
            <blockquote
              className="mt-4 border-l-2 pl-3.5 font-serif-editorial text-[15px] leading-relaxed font-medium text-fg"
              style={{ borderColor: adaptedAccent }}
            >
              {activeCounty.tagline}
            </blockquote>

            {/* Cultural Overview */}
            <p className="mt-3.5 text-sm leading-[1.75] text-fg-muted">
              {activeCounty.overview}
            </p>

            {/* Landmarks */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {activeCounty.landmarks.map((place) => (
                <span
                  key={place}
                  className="inline-flex items-center gap-1 rounded border border-line bg-surface-subtle px-2.5 py-1 text-xs text-fg-muted"
                >
                  <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                  <span>{place}</span>
                </span>
              ))}
            </div>

            {/* Specialties Section */}
            <div className="mt-6 border-t border-line pt-5">
              <div className="mb-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="font-serif-editorial text-base font-bold tracking-[0.06em] text-fg">
                    在地代表特產
                  </h3>
                </div>
                <span className="font-display-en tabular-nums text-xs tracking-[0.14em] text-fg-muted uppercase">
                  {activeCounty.specialties.length} Curated Items
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {activeCounty.specialties.map((item) => (
                  <article
                    key={item.name}
                    className="group flex flex-col justify-between rounded-lg border border-line bg-surface-subtle/75 p-3.5 transition-colors duration-200 hover:border-primary/45 hover:bg-surface"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium"
                          style={{
                            backgroundColor: hexWithAlpha(adaptedAccent, 0.14),
                            color: adaptedAccent,
                          }}
                        >
                          <SpecialtyIcon category={item.category} className="h-3 w-3" />
                          <span>{item.category}</span>
                        </span>
                        <span className="text-[11px] text-fg-muted">{item.season}</span>
                      </div>

                      <h4 className="mt-2 font-serif-editorial text-[15px] font-bold text-fg">
                        {item.name}
                      </h4>

                      <p className="mt-1 text-[11px] font-medium tracking-[0.04em] text-accent">
                        {item.flavorNote}
                      </p>

                      <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Indigenous Traditional Territory & Terroir */}
            {indigenousProfile && (
              <div className="mt-5 rounded-xl border border-austronesian/30 bg-surface-subtle/85 p-4">
                <div className="flex items-center gap-1.5">
                  <Feather className="h-3.5 w-3.5 text-austronesian" aria-hidden="true" />
                  <h3 className="font-serif-editorial text-sm font-bold text-fg">
                    原住民族傳統領域與原鄉風物
                  </h3>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {indigenousProfile.peoples.map((p) => (
                    <span
                      key={p}
                      className="rounded border border-austronesian/25 bg-surface px-2 py-0.5 text-[11px] font-medium text-austronesian"
                    >
                      {p}
                    </span>
                  ))}
                </div>

                <p className="mt-2 font-serif-editorial text-xs font-bold text-primary">
                  {indigenousProfile.heritageHeadline}
                </p>

                <p className="mt-1.5 text-xs leading-[1.75] text-fg-muted">
                  {indigenousProfile.culturalMemory}
                </p>

                {indigenousProfile.terroirItems.map((item) => (
                  <div
                    key={item.name}
                    className="mt-2.5 rounded-lg border border-line bg-surface px-3 py-2 text-[11px]"
                  >
                    <div className="font-semibold text-fg">{item.name}</div>
                    <p className="mt-0.5 leading-relaxed text-fg-muted">{item.note}</p>
                  </div>
                ))}

                {countyArchiveImages.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {countyArchiveImages.slice(0, 2).map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => onOpenLightbox(img.id, countyArchiveImages)}
                        onMouseEnter={() => {
                          preloadArchiveImage(img);
                          onPrefetchLightbox?.();
                        }}
                        onFocus={() => {
                          preloadArchiveImage(img);
                          onPrefetchLightbox?.();
                        }}
                        className="group flex w-full cursor-pointer items-center gap-3 rounded-lg border border-line bg-surface p-2 text-left transition-colors hover:border-primary"
                      >
                        <img
                          src={getArchiveImageThumbSrc(img)}
                          alt={img.title}
                          width={img.thumbWidth}
                          height={img.thumbHeight}
                          loading="lazy"
                          decoding="async"
                          className="h-14 w-18 shrink-0 rounded-lg border border-line object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1 text-[10px]">
                            <span className="font-display-en tabular-nums font-semibold text-heritage">
                              {img.year}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-primary transition-colors group-hover:text-accent">
                              <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                              <span>歷史圖卡</span>
                            </span>
                          </div>
                          <div className="mt-0.5 font-serif-editorial text-xs font-bold text-fg line-clamp-1">
                            {img.title}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Historical Lineage Time-Travel Strip */}
            {historicalLineage.length > 0 && (
              <div className="mt-5 border-t border-line pt-4">
                <div className="mb-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <History className="h-3.5 w-3.5 text-heritage" aria-hidden="true" />
                    <h3 className="font-serif-editorial text-xs font-bold tracking-[0.06em] text-fg">
                      歷代疆域演變脈絡（點選穿越看歷史地圖）
                    </h3>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {historicalLineage.map((item) => (
                    <button
                      key={`${item.eraId}-${item.regionId}`}
                      type="button"
                      onMouseEnter={onPrefetchHistorical}
                      onFocus={onPrefetchHistorical}
                      onClick={() => onJumpToHistoricalEra(item.eraId, item.regionId)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface-subtle/85 px-2.5 py-1 text-[11px] text-fg transition-colors hover:border-heritage hover:bg-surface"
                    >
                      <span className="font-semibold text-heritage">{item.eraShortLabel}</span>
                      <span className="text-fg-muted">{item.regionName}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </m.div>
        ) : (
          <m.div
            key="editorial-intro"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-line/80 pb-3.5">
                <span className="font-display-en text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                  CURATORIAL NOTE
                </span>
                <span className="tabular-nums text-xs text-fg-muted">22 Counties · 88 Specialties</span>
              </div>

              <h2 className="mt-6 font-serif-editorial text-2xl leading-snug font-bold tracking-[0.04em] text-fg sm:text-3xl">
                輕觸島嶼輪廓，
                <br />
                展開二十二縣市風土味覺。
              </h2>

              <p className="mt-4 text-sm leading-[1.8] text-fg-muted">
                從北端霧氣氤氳的基隆雨港、九降風吹拂的竹塹曬柿架，到阿里山雲海茶園、府城四百年小吃，以及黑潮彼端的離島群嶼——台灣每一座縣市，都在地形、季風與職人手作之間，沉澱出獨一無二的地方特產。
              </p>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={onRandomExplore}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-on-primary shadow-editorial-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover"
                >
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                  <span>隨機漫遊一縣市</span>
                </button>
              </div>

              {/* Regional Breakdown */}
              <div className="mt-7 border-t border-line pt-5">
                <h3 className="text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase">
                  五大風土分區概覽
                </h3>
                <div className="mt-3 space-y-2">
                  {REGION_SUMMARY.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between gap-3 rounded-lg border border-line/80 bg-surface-subtle/70 px-3.5 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-serif-editorial font-bold text-fg">
                          {r.label}
                        </span>
                        <span className="text-fg-muted">{r.desc}</span>
                      </div>
                      <span className="shrink-0 tabular-nums font-medium text-primary">{r.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Editor's Quick Picks */}
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase">
                編輯精選快速入口
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {FEATURED_COUNTIES.map((county) => (
                  <button
                    key={county.id}
                    type="button"
                    onMouseEnter={() => onHoverCounty(county.id)}
                    onMouseLeave={() => onHoverCounty(null)}
                    onClick={() => onSelectCounty(county.id)}
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-line bg-surface-subtle/70 px-3 py-2.5 text-left transition-all duration-200 hover:border-accent/60 hover:bg-surface"
                  >
                    <div>
                      <div className="font-serif-editorial text-sm font-bold text-fg">
                        {county.displayName}
                      </div>
                      <div className="text-[11px] text-fg-muted">
                        {county.specialties[0]?.name}
                      </div>
                    </div>
                    <StampBadge
                      text={county.stampText}
                      color={adaptAccentColor(county.accentColor, theme)}
                      size="sm"
                    />
                  </button>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </aside>
  );
});
