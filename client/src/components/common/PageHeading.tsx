import type { ReactNode } from 'react'
type Props = { eyebrow: string; title: string; description: string; action?: ReactNode }
function PageHeading({ eyebrow, title, description, action }: Props) {
 return <div className="page-heading"><div><div className="page-heading__eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action && <div className="page-heading__action">{action}</div>}</div>
}
export default PageHeading
