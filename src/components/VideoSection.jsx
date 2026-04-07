import SectionTitle from './SectionTitle';

function VideoSection({ videoSrc, posterSrc }) {
  return (
    <section id="video" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/10 px-5 py-6 md:px-6 md:py-7">
          <SectionTitle
            eyebrow="Video"
            title="Loyihaning haqiqiy ritmini videoda ko'ring"
            description="HENGTAIning ko'lami va savdo muhiti qanday bo'lishini bir qarashda ko'rsatadigan asosiy video."
          />
        </div>

        <div className="px-4 pb-5 pt-5 md:p-6">
          <div className="overflow-hidden rounded-[24px] bg-black shadow-soft md:rounded-[28px] md:border md:border-black/10 md:bg-white md:p-2">
            <video
              className="aspect-video w-full rounded-[24px] bg-black object-cover object-center md:rounded-[20px]"
              src={videoSrc}
              poster={posterSrc}
              controls
              playsInline
              preload="metadata"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default VideoSection;
