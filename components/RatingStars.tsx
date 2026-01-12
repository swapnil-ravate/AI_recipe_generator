import './RatingStars.css';

interface RatingStarsProps {
    rating: number; // 0-5
    size?: number;
}

export default function RatingStars({ rating, size = 16 }: RatingStarsProps) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
        <div className="rating-stars">
            {/* Full stars */}
            {Array.from({ length: fullStars }).map((_, i) => (
                <span key={`full-${i}`} className="star star-full" style={{ fontSize: `${size}px` }}>
                    ★
                </span>
            ))}

            {/* Half star */}
            {hasHalfStar && (
                <span className="star star-half" style={{ fontSize: `${size}px` }}>
                    ★
                </span>
            )}

            {/* Empty stars */}
            {Array.from({ length: emptyStars }).map((_, i) => (
                <span key={`empty-${i}`} className="star star-empty" style={{ fontSize: `${size}px` }}>
                    ★
                </span>
            ))}

            <span className="rating-value">{rating.toFixed(1)}</span>
        </div>
    );
}
