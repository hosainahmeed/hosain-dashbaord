import { ArrowLeft, Menu } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useHeaderAccessory } from '@/components/layout/header-accessory-context'
import { useOpenNavDrawer } from '@/components/layout/nav-drawer-context'
import { iconButtonStyles } from '@/components/ui/button-styles'
import { IconButton } from '@/components/ui/IconButton'
import { cn } from '@/lib/cn'

type PageHeaderProps = {
  title: string
  description?: ReactNode
  actions?: ReactNode
  backTo?: { to: string; label: string }
  className?: string
}

export function PageHeader({ title, description, actions, backTo, className }: PageHeaderProps) {
  const openNav = useOpenNavDrawer()
  const accessory = useHeaderAccessory()
  return (
    <header
      className={cn(
        'sticky top-0 z-20 -mx-4 bg-bg/85 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 lg:py-5',
        className,
      )}
    >
      <div className="flex min-h-11 items-center gap-2">
        <IconButton
          label="Open navigation"
          icon={<Menu className="size-5" />}
          onClick={openNav}
          className="-ml-2 lg:hidden"
        />
        {backTo && (
          <Link to={backTo.to} aria-label={backTo.label} title={backTo.label} className={iconButtonStyles('ghost')}>
            <ArrowLeft className="size-5" />
          </Link>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="page-title truncate text-[22px] leading-tight sm:text-[28px]">{title}</h1>
          {description && <p className="mt-0.5 hidden truncate text-[14px] text-text-3 sm:block">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        {accessory}
      </div>
    </header>
  )
}
