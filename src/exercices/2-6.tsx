interface BadgeProps {
  count: number;
}

export function Badge({ count }: BadgeProps) {
  return <span className="badge">{count}</span>;
}

interface NotificationBellProps {
  count: number;
}

export function NotificationBell({ count }: NotificationBellProps) {
  return <div>{count > 0 && <Badge count={count} />}</div>;
}
