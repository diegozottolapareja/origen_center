import { useNavigate, useLocation } from 'react-router'
import {
  LayoutDashboard, CalendarDays, ClipboardCheck, Users, User,
  BarChart2, Building2, ScrollText, Settings,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { BottomNav } from './BottomNav'
import { useAuth } from '@/app/contexts/AuthContext'
import { getNavItems } from '@/config/navigationConfig'

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  CalendarDays,
  ClipboardCheck,
  Users,
  User,
  BarChart2,
  Building2,
  ScrollText,
  Settings,
}

export function AppBottomNav() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  if (!user) return null

  const configItems = getNavItems(user.role)

  const navItems = configItems.map(item => ({
    id: item.id,
    label: item.label,
    Icon: ICON_MAP[item.icon] ?? LayoutDashboard,
    onClick: () => navigate(item.path),
  }))

  // Determine active tab from current path
  const activeId = configItems.find(item => location.pathname === item.path)?.id
    ?? configItems.find(item => location.pathname.startsWith(item.path) && item.path !== '/')?.id
    ?? configItems[0]?.id

  return <BottomNav items={navItems} activeId={activeId} />
}
