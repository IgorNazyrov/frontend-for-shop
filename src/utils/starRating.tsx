import { StarFilled, StarOutlined } from "@ant-design/icons";

export const StarRating = (rating: number | undefined) => {
  if (rating === undefined) {
    return (
      <div>Not specified</div>
    )
  }
  
  return (
    <div className={"StarsContainer"}>
      {Array.from({ length: 5 }, (_, index) =>
        index < rating ? (
          <StarFilled key={index} style={{ color: "#faad14;" }} />
        ) : (
          <StarOutlined key={index} style={{ color: "#8c8c8c;" }} />
        )
      )}
    </div>
  );
};
