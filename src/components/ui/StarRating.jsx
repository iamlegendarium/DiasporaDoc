import { Star } from 'lucide-react'

export default function StarRating({ rating, count, size = 14 }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < Math.floor(rating) ? 'star-filled fill-[#FFB547]' : 'star-empty fill-[#1E2D45]'}
            strokeWidth={0}
          />
        ))}
      </div>
      <span className="text-xs font-mono text-[#F0F4FF]">{rating.toFixed(1)}</span>
      {count != null && <span className="text-xs text-[#6B7A99]">({count})</span>}
    </div>
  )
}
