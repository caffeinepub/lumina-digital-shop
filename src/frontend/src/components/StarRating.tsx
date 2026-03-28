import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: number;
  showCount?: boolean;
  reviewCount?: number;
}

export function StarRating({
  rating,
  size = 12,
  showCount = false,
  reviewCount,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const stars = [0, 1, 2, 3, 4];

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {stars.map((i) => (
          <Star
            key={`star-${i}`}
            style={{ width: size, height: size }}
            className={
              i < fullStars || (i === fullStars && hasHalf)
                ? "star-filled"
                : "star-empty"
            }
            fill={
              i < fullStars || (i === fullStars && hasHalf)
                ? "currentColor"
                : "none"
            }
          />
        ))}
      </div>
      {showCount && reviewCount !== undefined && (
        <span className="text-xs text-muted-foreground ml-0.5">
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
}
