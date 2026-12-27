import "./animations.css";

// layout.tsx ek bar-i toiri hoy, kintu template.tsx protibar notun page-e gele notun kore toiri hoy.
// Tai page bodlalei "page-enter" animation abar chole.
export default function PublicGroupTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="page-enter">{children}</div>;
}
