import { Water } from "./Water";

export function AuthPage({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <div className="auth">
      <div className="auth-water"><Water mode="shore" /></div>
      <div className="auth-body">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </div>
  );
}
