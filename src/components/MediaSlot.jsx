import { getMediaSlot } from '../data/media';

export function MediaSlot({
  slotId,
  alt,
  priority = false,
  aspectClass = 'aspect-[3/2]',
  className = '',
}) {
  const { src } = getMediaSlot(slotId);
  return (
    <div className={`media-frame ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        style={{ objectPosition: slotId === 'hero-workshop' ? 'right center' : 'center' }}
      />
    </div>
  );
}
