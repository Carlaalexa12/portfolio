
import { ReactNode } from "react";
export function Button({ children }: { children: ReactNode }) {
  return <button className="btn btn-primary">{children}</button>
}
