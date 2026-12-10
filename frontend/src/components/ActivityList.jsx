import ActivityCard from './ActivityCard';

export default function ActivityList({
  activities,
  onDeleteClick,
  showManageButtons = true,
  gridClassName = 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'
}) {
  return (
    <div className={gridClassName}>
      {activities.map((activity) => (
        <ActivityCard
          key={activity._id}
          activity={activity}
          onDeleteClick={onDeleteClick}
          showManageButtons={showManageButtons}
        />
      ))}
    </div>
  );
}
