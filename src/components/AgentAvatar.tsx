export default function AgentAvatar({
  isParker = false,
  portrait,
  character,
}: {
  isParker?: boolean;
  portrait?: string;
  character?: string;
}) {
  return (
    <div className="agent-character">
      <img
        src={portrait || (
          isParker ? "/parker.png" : "/iris.png"
        )}
        alt={character || (
          isParker
            ? "Parker — Procurement Agent"
            : "Iris — Inventory Agent"
        )}
      />
    </div>
  );
}
