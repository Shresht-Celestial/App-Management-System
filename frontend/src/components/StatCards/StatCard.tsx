import "./StatCard.css";

type statCardProps = {
  title: string;
  count: number;
  icon: React.ReactNode;
};

function StatCard({ title, count, icon }: statCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-card-left-section">
        <p>{title}</p>

        <h1>{count}</h1>
      </div>

      <div className="stat-card-right-section">
        <div className="stat-card-icon-div">
          <span className="stat-card-icon">{icon}</span>
        </div>
      </div>
    </div>
  );
}

export default StatCard;
