import {
  Users,
  GraduationCap,
  BriefcaseBusiness,
  CalendarCheck,
} from "lucide-react";

const icons = {
  users: Users,
  graduation: GraduationCap,
  briefcase: BriefcaseBusiness,
  calendar: CalendarCheck,
};

function StatCard({ stat }) {
  const Icon = icons[stat.icon];

  return (
    <div className="stat-card">
      <div className={`stat-icon ${stat.color}`}>
        <Icon size={22} />
      </div>

      <div className="stat-details">
        <p>{stat.title}</p>
        <h3>{stat.value}</h3>
        <span>{stat.change}</span>
      </div>
    </div>
  );
}

export default StatCard;
