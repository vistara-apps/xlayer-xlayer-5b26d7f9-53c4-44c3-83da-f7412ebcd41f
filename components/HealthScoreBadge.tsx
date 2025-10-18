interface HealthScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export function HealthScoreBadge({ score, size = "md" }: HealthScoreBadgeProps) {
  const getScoreConfig = (score: number) => {
    if (score >= 90) {
      return {
        label: "Excellent",
        bgColor: "bg-green-500",
        textColor: "text-white",
      };
    } else if (score >= 70) {
      return {
        label: "Good",
        bgColor: "bg-blue-500",
        textColor: "text-white",
      };
    } else if (score >= 50) {
      return {
        label: "Fair",
        bgColor: "bg-yellow-500",
        textColor: "text-white",
      };
    } else {
      return {
        label: "Poor",
        bgColor: "bg-red-500",
        textColor: "text-white",
      };
    }
  };

  const config = getScoreConfig(score);
  
  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-2",
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`inline-flex items-center rounded-full font-medium ${config.bgColor} ${config.textColor} ${sizeClasses[size]}`}>
        {config.label}
      </span>
      <span className="text-gray-400 text-sm font-semibold">
        {score}/100
      </span>
    </div>
  );
}
