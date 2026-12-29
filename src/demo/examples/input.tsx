import { Search01Icon } from '@hugeicons/core-free-icons'

import { GlassButton } from '../../components/glass/glass-button'
import { GlassInput } from '../../components/glass/glass-input'
import { Icon } from '../../components/sign-in/icon'

/** Type to see the drop part from the end. Send the form empty or half filled to see it shake. */
export function Account() {
  return (
    <form className="demo-form" onSubmit={(e) => e.preventDefault()}>
      <GlassInput icon={<Icon of={Search01Icon} />} type="search" placeholder="Search notes" aria-label="Search notes" />
      <GlassInput label="Email" type="email" name="email" autoComplete="off" required />
      <GlassInput label="Password" type="password" name="password" autoComplete="new-password" minLength={8} required description="At least 8 characters." />
      <GlassButton solid type="submit">Create account</GlassButton>
    </form>
  )
}
