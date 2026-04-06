import { useStore } from "../store/useStore";

const RoleSwitcher = () => {
  const { role, setRole } = useStore();

  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
      className="bg-card border border-border p-2 rounded-md"
    >
      <option value="viewer">Viewer</option>
      <option value="admin">Admin</option>
    </select>
  );
};

export default RoleSwitcher;