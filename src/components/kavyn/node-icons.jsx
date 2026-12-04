import { Activity } from 'lucide-react'
import { NODE_ICONS } from './node-icon-set'

export function NodeIcon({ name, ...props }) {
  const Icon = NODE_ICONS[name] ?? Activity
  return <Icon {...props} />
}
