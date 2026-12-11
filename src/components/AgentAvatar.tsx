export default function AgentAvatar({
  isParker = false
}: {
  isParker?: boolean
}) {
  return (
    <div className="agent-character">
      <img
        src={isParker ? "/stockout-agent.png" : "/iris.png"}
        alt={isParker ? "Parker — Procurement Agent" : "Iris — Inventory Agent"}
      />
    </div>
  );
}
