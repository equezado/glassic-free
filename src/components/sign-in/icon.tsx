import type { Home01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

export type IconShape = typeof Home01Icon
/** Every icon of the screen goes through here: swap the set in one place. */
export const Icon = ({ of, size = 20 }: { of: IconShape; size?: number }) => <HugeiconsIcon icon={of} size={size} strokeWidth={1.8} aria-hidden />
